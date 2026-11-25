import { clerkClient } from "@clerk/express";
import User from "../models/User.js";

// Create the database record for a Clerk user whose webhook never arrived
const createUserFromClerk = async (userId) => {
  const clerkUser = await clerkClient.users.getUser(userId);
  const email = clerkUser.emailAddresses[0]?.emailAddress;

  const userData = {
    email,
    username: [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || clerkUser.username || email,
    image: clerkUser.imageUrl,
  };

  try {
    return await User.create({ _id: userId, ...userData });
  } catch (error) {
    // 11000: the webhook or a parallel request created this user first
    if (error.code === 11000) return User.findById(userId);
    throw error;
  }
};

// Middleware to check if user is authenticated
export const protect = async (req, res, next) => {
  try {
    const { userId } = req.auth;
    if (!userId) {
      return res.json({ success: false, message: "not authenticated" });
    }

    req.user = (await User.findById(userId)) || (await createUserFromClerk(userId));
  } catch (error) {
    console.error("Failed to load user:", error.message);
    return res.status(500).json({ success: false, message: "Failed to load user" });
  }

  next();
};

// Middleware to allow administrators only, use after protect
export const requireAdmin = (req, res, next) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ success: false, message: "Administrator access required" });
  }
  next();
};
