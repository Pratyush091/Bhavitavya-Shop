// models/Order.js
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      artwork: { type: mongoose.Schema.Types.ObjectId, ref: "Artwork", required: true },
      quantity: { type: Number, required: true },
    },
  ],
  total: { type: Number, required: true },
  status: { type: String, enum: ["placed", "processing", "delivering", "delivered"], default: "placed" },
  address: String,
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
