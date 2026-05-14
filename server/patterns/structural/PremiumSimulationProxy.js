// Proxy Pattern: controls access to premium simulation capabilities.
export class PremiumSimulationProxy {
  constructor(user, targetSimulation) {
    this.user = user;
    this.targetSimulation = targetSimulation;
  }

  run(config) {
    if (!this.user.premium && config.duration > 15) {
      throw new Error("Premium required for long-duration advanced scenarios");
    }
    return this.targetSimulation(config);
  }
}
