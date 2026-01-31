import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
  name: String,
  email: String,
  service: String,
  budget: String,
  message: String,
}, { timestamps: true });

export default mongoose.models.Lead ||
  mongoose.model("Lead", LeadSchema);
