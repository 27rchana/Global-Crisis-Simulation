// Builder Pattern: step-by-step simulation configuration construction.
export class SimulationBuilder {
  constructor() {
    this.simulation = {
      country: "",
      duration: 10,
      difficulty: "balanced",
      policies: {},
      crisisType: "pandemic"
    };
  }

  setCountry(country) {
    this.simulation.country = country;
    return this;
  }

  setDuration(duration) {
    this.simulation.duration = duration;
    return this;
  }

  setDifficulty(difficulty) {
    this.simulation.difficulty = difficulty;
    return this;
  }

  setPolicies(policies) {
    this.simulation.policies = policies;
    return this;
  }

  setCrisisType(crisisType) {
    this.simulation.crisisType = crisisType;
    return this;
  }

  build() {
    return { ...this.simulation };
  }
}
