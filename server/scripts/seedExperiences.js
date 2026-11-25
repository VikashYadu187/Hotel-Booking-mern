// Adds the sample experiences and links them to existing hotels in the same city.
// Safe to run again: experiences that already exist are never overwritten.
//
//   npm run seed:experiences -- --dry-run   shows what would happen, changes nothing
//   npm run seed:experiences
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../configs/db.js";
import Experience from "../models/Experience.js";
import Hotel from "../models/Hotel.js";
import { sampleExperiences } from "../data/sampleExperiences.js";
import { slugify } from "../data/experienceCategories.js";

const dryRun = process.argv.includes("--dry-run");

const hotelIdsIn = (hotels, city) =>
  city
    ? hotels.filter((hotel) => hotel.city.trim().toLowerCase() === city.toLowerCase()).map((hotel) => hotel._id.toString())
    : [];

try {
  await connectDB();
  const hotels = await Hotel.find().select("city").lean();

  for (const { hotelCity, ...sample } of sampleExperiences) {
    const slug = slugify(sample.title);
    const relatedHotels = hotelIdsIn(hotels, hotelCity);
    const existing = await Experience.findOne({ slug });

    if (!existing) {
      if (!dryRun) await Experience.create({ ...sample, slug, relatedHotels });
      console.log(`${dryRun ? "would add" : "added"}: ${sample.title} (${relatedHotels.length} hotels)`);
    } else if (existing.relatedHotels.length === 0 && relatedHotels.length > 0) {
      // Links hotels that were registered after the first run
      if (!dryRun) await Experience.updateOne({ slug }, { relatedHotels });
      console.log(`${dryRun ? "would link" : "linked"}: ${sample.title} (${relatedHotels.length} hotels)`);
    } else {
      console.log(`unchanged: ${sample.title}`);
    }
  }
} catch (error) {
  console.error("Seeding failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
