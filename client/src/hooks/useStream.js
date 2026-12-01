import { useState, useRef, useEffect } from "react";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_BASE_URL;

/**
 * Generic streaming hook for all social/AI tools.
 * @param {string} endpoint  – e.g. "/api/social/instagram/caption"
 */
export const useStream = (endpoint) => {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const { getToken } = useAuth();
  const resultRef = useRef(null);

  // Auto-scroll as tokens arrive
  useEffect(() => {
    if (resultRef.current) {
      resultRef.current.scrollTop = resultRef.current.scrollHeight;
    }
  }, [content]);

  const generate = async (body) => {
    try {
      setLoading(true);
      setContent("");
      const token = await getToken();

      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({ message: "Server error" }));
        toast.error(err.message || "Something went wrong");
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop();
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const raw = line.slice(6).trim();
          if (raw === "[DONE]") break;
          try {
            const parsed = JSON.parse(raw);
            if (parsed.error) { toast.error(parsed.error); break; }
            if (parsed.token) setContent((prev) => prev + parsed.token);
          } catch (e) {
            console.error("Error parsing stream token:", e);
          }
        }
      }
    } catch (err) {
      if (err.name === "AbortError") {
        console.log("Stream manually aborted");
      } else {
        console.error("Stream failed:", err);
        toast.error(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return { content, loading, generate, resultRef, setContent };
};
