import mongoose from "mongoose";

const PlanSchema = new mongoose.Schema({
  name: String,
  price: String,
  description: String,
  features: [String],
  popular: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

export default mongoose.models.Plan ||
  mongoose.model("Plan", PlanSchema);
