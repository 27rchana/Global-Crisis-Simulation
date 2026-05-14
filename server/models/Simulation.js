import mongoose from "mongoose";

const yearlyMetricSchema = new mongoose.Schema(
  {
    year: Number,
    metrics: mongoose.Schema.Types.Mixed,
    event: String
  },
  { _id: false }
);

const simulationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    crisisType: {
      type: String,
      enum: ["pandemic", "climate", "economic", "conflict"],
      required: true
    },
    country: { type: String, required: true },
    duration: { type: Number, required: true, min: 1, max: 50 },
    policies: { type: mongoose.Schema.Types.Mixed, required: true },
    results: {
      finalMetrics: mongoose.Schema.Types.Mixed,
      history: [yearlyMetricSchema]
    },
    score: { type: Number, default: 0 }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export default mongoose.model("Simulation", simulationSchema);
