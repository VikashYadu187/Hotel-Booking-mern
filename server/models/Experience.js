import mongoose from "mongoose";
import { EXPERIENCE_CATEGORIES } from "../data/experienceCategories.js";
const { Schema } = mongoose;

const isHttpsUrl = (value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

const imageUrl = { validator: isHttpsUrl, message: "Images must be valid https URLs" };

const experienceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 140,
      match: [/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug may only contain letters, numbers and hyphens"],
    },
    shortDescription: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true, maxlength: 5000 },
    category: {
      type: String,
      required: true,
      enum: { values: EXPERIENCE_CATEGORIES, message: "Unknown category" },
    },
    coverImage: { type: String, required: true, trim: true, validate: imageUrl },
    gallery: [{ type: String, trim: true, validate: imageUrl }],
    location: { type: String, required: true, trim: true, maxlength: 120 },
    highlights: [{ type: String, trim: true, maxlength: 160 }],
    relatedHotels: [{ type: String, ref: "Hotel" }],
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Experience = mongoose.model("Experience", experienceSchema);

export default Experience;
