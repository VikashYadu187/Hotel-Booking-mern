// Gives or removes administrator access. The user must have signed in to the site at least once.
//
//   npm run set-admin -- user@example.com
//   npm run set-admin -- user@example.com --remove
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../configs/db.js";
import User from "../models/User.js";

const email = process.argv.slice(2).find((arg) => !arg.startsWith("--"));
const isAdmin = !process.argv.includes("--remove");

try {
  if (!email) throw new Error("Usage: npm run set-admin -- user@example.com [--remove]");

  await connectDB();
  const users = await User.find({ email }).select("_id").lean();
  if (users.length !== 1) throw new Error(`Expected one user with this email, found ${users.length}`);

  await User.updateOne({ _id: users[0]._id }, { isAdmin });
  console.log(`${email} is ${isAdmin ? "now" : "no longer"} an administrator`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
