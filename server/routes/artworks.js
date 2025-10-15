// routes/artworks.js
import express from "express";
import Artwork from "../models/Artwork.js";
const router = express.Router();

// Get all artworks
router.get("/", async (req, res) => {
  const artworks = await Artwork.find().populate("artist", "name email avatar");
  res.json(artworks);
});

// Get single artwork
router.get("/:id", async (req, res) => {
  const artwork = await Artwork.findById(req.params.id).populate("artist", "name email avatar");
  if (!artwork) return res.status(404).json({ message: "Artwork not found" });
  res.json(artwork);
});

export default router;
