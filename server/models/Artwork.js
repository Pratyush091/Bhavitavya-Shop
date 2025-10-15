// models/Artwork.js
import mongoose from "mongoose";

const artworkSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  images: [String], // multiple images
  category: { type: String },
  medium: { type: String },
  size: { type: String },
  description: String,
  story: String,
  artist: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // reference to artist
  featured: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Artwork", artworkSchema);
