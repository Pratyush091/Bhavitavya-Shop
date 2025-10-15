import dotenv from "dotenv";
dotenv.config();
import mongoose from 'mongoose';
import artworksData from './data/artworks.js';
import Artwork from './models/Artwork.js'; // your mongoose model

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

console.log('✅ Connected to MongoDB');

try {
  await Artwork.deleteMany(); // Clear existing artworks
  const inserted = await Artwork.insertMany(artworksData);
  console.log('✅ Artworks inserted:', inserted.length);
} catch (err) {
  console.error('❌ Failed to insert artworks:', err);
}

await mongoose.disconnect();
