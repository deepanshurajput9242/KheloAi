import sql from "../config/db.config.js";
import { getAuth } from "@clerk/express";

export const getUserCreations = async (req, res) => {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return res.json({ success: false, message: "User not authenticated" });
    }
    const creations =
      await sql`SELECT * FROM creations WHERE user_id = ${userId} ORDER BY created_at DESC`;
    res.json({ success: true, creations: creations || [] });
  } catch (error) {
    console.error("getUserCreations error:", error.message);
    res.json({ success: false, message: error.message, creations: [] });
  }
};

export const getPublishedCreations = async (req, res) => {
  try {
    const creations =
      await sql`SELECT * FROM creations WHERE publish = true ORDER BY created_at DESC`;
    res.json({ success: true, creations: creations || [] });
  } catch (error) {
    console.error("getPublishedCreations error:", error.message);
    res.json({ success: false, message: error.message, creations: [] });
  }
};

export const toggleLikeCreation = async (req, res) => {
  try {
    const { userId } = getAuth(req);
    const { id } = req.body;

    const [creation] = await sql`SELECT * FROM creations WHERE id = ${id}`;

    if (!creation) {
      return res.json({ success: false, message: "Creation not found." });
    }

    const currentLikes = creation.likes || [];
    const userIdStr = userId.toString();
    let updatedLikes;
    let message;

    if (currentLikes.includes(userIdStr)) {
      updatedLikes = currentLikes.filter((user) => user !== userIdStr);
      message = "Creation unliked.";
    } else {
      updatedLikes = [...currentLikes, userIdStr];
      message = "Creation liked.";
    }

    const formattedArray = `{${updatedLikes.join(",")}}`;
    await sql`UPDATE creations SET likes = ${formattedArray}::text[] WHERE id = ${id}`;
    res.json({ success: true, message });
  } catch (error) {
    console.error("toggleLikeCreation error:", error.message);
    res.json({ success: false, message: error.message });
  }
};
