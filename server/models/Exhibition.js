// models/Exhibition.js
import mongoose from "mongoose";

const exhibitionSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  time: String,
  location: String,
  image: String,
  featured: Boolean,
  attendees: { type: Number, default: 0 },
  registeredUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
}, { timestamps: true });

export default mongoose.model("Exhibition", exhibitionSchema);
