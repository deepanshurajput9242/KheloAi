import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider, ClerkLoaded, ClerkLoading } from "@clerk/clerk-react";
import { dark } from "@clerk/themes";
import CentralLoader from "./components/ui/CentralLoader";
import { Analytics } from "@vercel/analytics/react";

// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

createRoot(document.getElementById("root")).render(
  <ClerkProvider
    publishableKey={PUBLISHABLE_KEY}
    afterSignOutUrl="/"
    appearance={{
      baseTheme: dark,
      variables: {
        colorPrimary: "#e8602e",
        colorBackground: "#0d0d11",
        colorInputBackground: "#16161e",
        colorInputText: "#ffffff",
        colorText: "#ececec",
        colorTextSecondary: "#9ca3af",
      },
      elements: {
        card: "bg-[#0d0d11] border border-white/10 shadow-2xl rounded-2xl",
        navbar: "bg-[#0d0d11]",
        headerTitle: "text-white font-bold",
        headerSubtitle: "text-gray-400",
        formButtonPrimary: "bg-gradient-to-r from-[#e8602e] to-[#ff8c5a] hover:opacity-90 text-white font-semibold shadow-lg shadow-[#e8602e]/20",
      },
    }}
  >
    <BrowserRouter>
      <ClerkLoading>
        <CentralLoader />
      </ClerkLoading>
      <ClerkLoaded>
        <App />
      </ClerkLoaded>
    </BrowserRouter>
    <Analytics />
  </ClerkProvider>
);
