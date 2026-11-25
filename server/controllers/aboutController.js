import mongoose from "mongoose";
import About, { ABOUT_ID } from "../models/About.js";
import Experience from "../models/Experience.js";
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import { defaultAboutContent } from "../data/aboutContent.js";

// Only these fields can be set through the API
const EDITABLE_FIELDS = Object.keys(defaultAboutContent);

// Real counts from the database, never stored or invented
const getStats = async () => {
  const [hotels, rooms, cities, experiences] = await Promise.all([
    Hotel.countDocuments(),
    Room.countDocuments({ isAvailable: true }),
    Hotel.distinct("city"),
    Experience.countDocuments({ isActive: true }),
  ]);
  const destinations = new Set(cities.map((city) => city.trim().toLowerCase())).size;
  return { hotels, rooms, destinations, experiences };
};

// API to get the About page content and platform statistics
// GET /api/about
export const getAbout = async (req, res) => {
  try {
    const [about, stats] = await Promise.all([
      About.findById(ABOUT_ID).select("-_id -__v -createdAt").lean(),
      getStats(),
    ]);
    res.json({ success: true, about: about || defaultAboutContent, stats });
  } catch (error) {
    console.error("About request failed:", error.message);
    res.status(500).json({ success: false, message: "Something went wrong, please try again" });
  }
};

// API to update the About page content (admin)
// PUT /api/about
export const updateAbout = async (req, res) => {
  try {
    const fields = Object.fromEntries(
      Object.entries(req.body || {}).filter(([key]) => EDITABLE_FIELDS.includes(key))
    );

    const about = (await About.findById(ABOUT_ID)) || new About({ _id: ABOUT_ID, ...defaultAboutContent });
    about.set(fields);
    await about.save();

    res.json({ success: true, message: "About page updated", about });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      const errors = Object.fromEntries(Object.entries(error.errors).map(([field, e]) => [field, e.message]));
      return res.status(400).json({ success: false, message: Object.values(errors)[0], errors });
    }
    if (error instanceof mongoose.Error.CastError) {
      return res.status(400).json({ success: false, message: `Invalid value for ${error.path}` });
    }
    console.error("About update failed:", error.message);
    res.status(500).json({ success: false, message: "Something went wrong, please try again" });
  }
};
