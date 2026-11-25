import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    _id: { type: String, required: true },
    username: { type: String, required: true },
    email: { type: String, required: true },
    image: { type: String, required: true },
    role: { type: String, enum: ["user", "hotelOwner"], default: "user", },
    // Set only with scripts/setAdmin.js, never through the API
    isAdmin: { type: Boolean, default: false },
    recentSearchedCities: [{ type: String, required: true }],
  }, { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;