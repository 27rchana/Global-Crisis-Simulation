// Prototype Pattern: clones simulation configuration objects.
export class SimulationPrototype {
  constructor(config) {
    this.config = config;
  }

  clone(overrides = {}) {
    return {
      ...structuredClone(this.config),
      ...overrides
    };
  }
}
