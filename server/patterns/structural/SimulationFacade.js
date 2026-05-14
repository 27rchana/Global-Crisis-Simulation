// Facade Pattern: unified high-level simulation operations API.
export class SimulationFacade {
  constructor(service) {
    this.service = service;
  }

  runSimulation(payload, user) {
    return this.service.run(payload, user);
  }

  applyPolicy(current, policyPatch) {
    return { ...current, ...policyPatch };
  }

  generateReport(result) {
    return {
      summary: "Simulation report generated",
      score: result.score,
      finalMetrics: result.results.finalMetrics
    };
  }
}
