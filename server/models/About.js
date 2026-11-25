import mongoose from "mongoose";
const { Schema } = mongoose;

// The About page is a single document with a fixed _id
export const ABOUT_ID = "about";
export const BENEFIT_ICONS = ["home", "badge", "location", "heart", "calendar", "guests"];

const aboutSchema = new Schema(
  {
    _id: { type: String, default: ABOUT_ID },
    heroTitle: { type: String, required: true, trim: true, maxlength: 120 },
    introduction: { type: String, required: true, trim: true, maxlength: 600 },
    story: { type: String, required: true, trim: true, maxlength: 5000 },
    mission: { type: String, required: true, trim: true, maxlength: 1000 },
    vision: { type: String, required: true, trim: true, maxlength: 1000 },
    benefits: [
      {
        _id: false,
        icon: { type: String, enum: BENEFIT_ICONS, default: "badge" },
        title: { type: String, required: true, trim: true, maxlength: 80 },
        description: { type: String, required: true, trim: true, maxlength: 300 },
      },
    ],
    contact: {
      email: { type: String, trim: true, default: "", maxlength: 120 },
      phone: { type: String, trim: true, default: "", maxlength: 40 },
      address: { type: String, trim: true, default: "", maxlength: 200 },
    },
  },
  { timestamps: true }
);

const About = mongoose.model("About", aboutSchema);

export default About;
