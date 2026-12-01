import { clerkClient, getAuth } from "@clerk/express";

export const auth = async (req, res, next) => {
  try {
    const { userId, has } = getAuth(req);

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized access." });
    }

    // Use Clerk Billing's has() — reads the live Stripe subscription state
    let hasPremiumPlan = false;
    if (typeof has === "function") {
      try {
        hasPremiumPlan = await has({ plan: "premium" });
      } catch {
        hasPremiumPlan = false;
      }
    }

    // Fetch user to read free usage counter from privateMetadata
    let user = null;
    try {
      user = await clerkClient.users.getUser(userId);
    } catch (err) {
      console.error("Clerk getUser error:", err.message);
    }

    const freeUsage = user?.privateMetadata?.free_usage ?? 0;

    if (hasPremiumPlan) {
      // Premium user: reset free_usage to 0 if it's non-zero (keeps metadata clean)
      if (freeUsage !== 0) {
        clerkClient.users.updateUserMetadata(userId, {
          privateMetadata: { free_usage: 0 },
        }).catch(() => {});
      }
      req.free_usage = 0;
    } else {
      req.free_usage = freeUsage;
    }

    req.plan = hasPremiumPlan ? "premium" : "free";
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
