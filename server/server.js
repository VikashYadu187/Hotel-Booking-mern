import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import { clerkMiddleware } from "@clerk/express";
import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import roomRouter from "./routes/roomRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import experienceRouter from "./routes/experienceRoutes.js";
import aboutRouter from "./routes/aboutRoutes.js";
import clerkWebhooks from "./controllers/clerkWebhooks.js";
import connectCloudinary from "./configs/cloudinary.js";
import { stripeWebhooks } from "./controllers/stripeWebhooks.js";

// Start connecting early; requests below wait for it and retry if it failed
connectDB().catch((error) => console.error("Database connection failed:", error.message));
connectCloudinary();

const app = express();
app.use(cors()); // Enable Cross-Origin Resource Sharing

// Make sure the database is connected before handling any API request
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
  } catch (error) {
    console.error("Database connection failed:", error.message);
    return res.status(503).json({ success: false, message: "Database unavailable, please try again" });
  }
  next();
});

// API to listen to Stripe Webhooks
app.post("/api/stripe",express.raw({ type: "application/json" }),stripeWebhooks);

// Middleware to parse JSON
app.use(express.json());
app.use(clerkMiddleware());

// API to listen to Clerk Webhooks
app.use("/api/clerk", clerkWebhooks);

app.get("/", (req, res) => res.send("API is working"));
app.use("/api/user", userRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/experiences", experienceRouter);
app.use("/api/about", aboutRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app;
