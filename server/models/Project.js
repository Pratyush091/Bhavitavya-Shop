// models/Project.js
import mongoose from "mongoose";

const projectApplicationSchema = new mongoose.Schema({
  artist: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  message: String,
  createdAt: { type: Date, default: Date.now },
});

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  deadline: Date,
  budget: String,
  clientName: String,
  clientEmail: String,
  status: { type: String, enum: ["pending", "in-progress", "completed"], default: "pending" },
  applications: [projectApplicationSchema],
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
