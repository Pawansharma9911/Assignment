import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  message: String,
  category: String,
  priority: String,
  keywords: [String],
  confidence: Number,
}, { timestamps: true });

export default mongoose.model("Ticket", ticketSchema);