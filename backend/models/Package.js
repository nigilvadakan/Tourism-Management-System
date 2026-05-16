const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["domestic", "international"], required: true },
    description: { type: String },
    highlights: { type: String },   // short "what to do" or "why choose this"
    price: { type: Number, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Package", packageSchema);
