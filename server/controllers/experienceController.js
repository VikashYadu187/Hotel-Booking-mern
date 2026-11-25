import mongoose from "mongoose";
import Experience from "../models/Experience.js";
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import { categoryList, findCategory, slugify } from "../data/experienceCategories.js";

// Paths used by the API itself, so they can't be used as a slug
const RESERVED_SLUGS = ["featured", "category", "admin"];

// Only these fields can be set through the API
const EDITABLE_FIELDS = [
  "title", "slug", "shortDescription", "description", "category", "coverImage",
  "gallery", "location", "highlights", "relatedHotels", "isFeatured", "isActive",
];

const LIST_FIELDS = "title slug shortDescription category coverImage location isFeatured createdAt updatedAt";

const pickFields = (body) =>
  Object.fromEntries(Object.entries(body || {}).filter(([key]) => EDITABLE_FIELDS.includes(key)));

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const sendError = (res, error) => {
  if (error instanceof RequestError) {
    return res.status(error.status).json({ success: false, message: error.message });
  }
  if (error instanceof mongoose.Error.ValidationError) {
    const errors = Object.fromEntries(Object.entries(error.errors).map(([field, e]) => [field, e.message]));
    return res.status(400).json({ success: false, message: Object.values(errors)[0], errors });
  }
  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ success: false, message: `Invalid value for ${error.path}` });
  }
  if (error.code === 11000) {
    return res.status(409).json({ success: false, message: "An experience with this slug already exists" });
  }
  console.error("Experience request failed:", error.message);
  res.status(500).json({ success: false, message: "Something went wrong, please try again" });
};

const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (error) {
    sendError(res, error);
  }
};

// Finds by _id when the value looks like one, otherwise by slug
const findExperience = (idOrSlug, filter = {}) => {
  const value = String(idOrSlug);
  const key = /^[a-f\d]{24}$/i.test(value) ? { _id: value } : { slug: value.toLowerCase() };
  return Experience.findOne({ ...key, ...filter });
};

const prepareFields = async (body) => {
  const fields = pickFields(body);

  if (fields.slug !== undefined && RESERVED_SLUGS.includes(String(fields.slug).trim().toLowerCase())) {
    throw new RequestError(400, "This slug is reserved, please choose another");
  }

  if (fields.category !== undefined) {
    // Unknown values are left as they are, so the model reports them
    fields.category = findCategory(fields.category)?.name ?? fields.category;
  }

  if (fields.relatedHotels !== undefined) {
    const ids = fields.relatedHotels;
    if (!Array.isArray(ids) || !ids.every((id) => typeof id === "string" && mongoose.isValidObjectId(id))) {
      throw new RequestError(400, "relatedHotels must be a list of hotel ids");
    }
    fields.relatedHotels = [...new Set(ids)];
    const found = await Hotel.countDocuments({ _id: { $in: fields.relatedHotels } });
    if (found !== fields.relatedHotels.length) {
      throw new RequestError(400, "One or more related hotels do not exist");
    }
  }

  return fields;
};

const listExperiences = async (res, filter) => {
  const experiences = await Experience.find({ isActive: true, ...filter })
    .select(LIST_FIELDS)
    .sort({ isFeatured: -1, createdAt: 1 })
    .lean();
  res.json({ success: true, experiences, categories: categoryList });
};

// API to get all active experiences, optionally by category
// GET /api/experiences?category=beach-getaways
export const getExperiences = handle(async (req, res) => {
  const { category } = req.query;
  if (!category) return listExperiences(res, {});

  const match = findCategory(category);
  if (!match) throw new RequestError(404, "Category not found");
  await listExperiences(res, { category: match.name });
});

// API to get featured experiences
// GET /api/experiences/featured
export const getFeaturedExperiences = handle(async (req, res) => {
  await listExperiences(res, { isFeatured: true });
});

// API to get experiences by category name or slug
// GET /api/experiences/category/:category
export const getExperiencesByCategory = handle(async (req, res) => {
  const match = findCategory(req.params.category);
  if (!match) throw new RequestError(404, "Category not found");
  await listExperiences(res, { category: match.name });
});

// API to get every experience, including inactive ones (admin)
// GET /api/experiences/admin
export const getAllExperiencesForAdmin = handle(async (req, res) => {
  const experiences = await Experience.find({}).sort({ createdAt: -1 }).lean();
  res.json({ success: true, experiences, categories: categoryList });
});

// API to get one active experience with its available hotels
// GET /api/experiences/:idOrSlug
export const getExperience = handle(async (req, res) => {
  const experience = await findExperience(req.params.idOrSlug, { isActive: true }).lean();
  if (!experience) throw new RequestError(404, "Experience not found");

  const { relatedHotels, ...details } = experience;

  // Only what visitors need: the owner and contact number stay private
  const hotels = await Hotel.find({ _id: { $in: relatedHotels } }).select("name address city").lean();
  const rooms = await Room.find({ hotel: { $in: hotels.map((h) => h._id.toString()) }, isAvailable: true })
    .select("hotel pricePerNight amenities images")
    .sort({ pricePerNight: 1 })
    .lean();

  const availableHotels = hotels
    .map((hotel) => {
      const hotelRooms = rooms.filter((room) => room.hotel === hotel._id.toString());
      const [cheapest] = hotelRooms;
      return cheapest && {
        ...hotel,
        image: cheapest.images[0] || "",
        startingPrice: cheapest.pricePerNight,
        roomId: cheapest._id,
        roomCount: hotelRooms.length,
      };
    })
    .filter(Boolean);

  // Facilities are what the available rooms really offer
  const facilities = [...new Set(rooms.flatMap((room) => room.amenities))];

  res.json({ success: true, experience: details, hotels: availableHotels, facilities });
});

// API to create an experience (admin)
// POST /api/experiences
export const createExperience = handle(async (req, res) => {
  const fields = await prepareFields(req.body);

  if (fields.slug === undefined && typeof fields.title === "string") {
    fields.slug = slugify(fields.title);
    if (RESERVED_SLUGS.includes(fields.slug)) fields.slug = `${fields.slug}-experience`;
  }

  const experience = await Experience.create(fields);
  res.status(201).json({ success: true, message: "Experience created", experience });
});

// API to update an experience (admin)
// PUT /api/experiences/:idOrSlug
export const updateExperience = handle(async (req, res) => {
  const experience = await findExperience(req.params.idOrSlug);
  if (!experience) throw new RequestError(404, "Experience not found");

  experience.set(await prepareFields(req.body));
  await experience.save();
  res.json({ success: true, message: "Experience updated", experience });
});

// API to delete an experience (admin)
// DELETE /api/experiences/:idOrSlug
export const deleteExperience = handle(async (req, res) => {
  const experience = await findExperience(req.params.idOrSlug);
  if (!experience) throw new RequestError(404, "Experience not found");

  await experience.deleteOne();
  res.json({ success: true, message: "Experience deleted" });
});
