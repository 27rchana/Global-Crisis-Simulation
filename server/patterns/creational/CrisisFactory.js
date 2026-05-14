import {
  ClimateModel,
  ConflictModel,
  EconomicModel,
  PandemicModel
} from "./CrisisModels.js";

// Factory Method Pattern: creates crisis model instances based on type.
export class CrisisFactory {
  static create(crisisType, metrics = {}) {
    switch (crisisType) {
      case "pandemic":
        return new PandemicModel(metrics);
      case "climate":
        return new ClimateModel(metrics);
      case "economic":
        return new EconomicModel(metrics);
      case "conflict":
        return new ConflictModel(metrics);
      default:
        throw new Error(`Unsupported crisis type: ${crisisType}`);
    }
  }
}
