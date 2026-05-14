import mongoose from "mongoose";

const countryMetricsSchema = new mongoose.Schema(
  {
    country: { type: String, required: true, unique: true },
    GDP: { type: Number, default: 1000 },
    HealthcareCapacity: { type: Number, default: 70 },
    StabilityIndex: { type: Number, default: 60 },
    PublicHappiness: { type: Number, default: 65 },
    EnvironmentalScore: { type: Number, default: 55 }
  },
  { timestamps: true }
);

export default mongoose.model("CountryMetrics", countryMetricsSchema);
