// Decorator Pattern: extends simulation result behavior dynamically.
export class BaseSimulationExecutor {
  execute(metrics) {
    return { ...metrics, event: null };
  }
}

export class SimulationDecorator {
  constructor(executor) {
    this.executor = executor;
  }

  execute(metrics) {
    return this.executor.execute(metrics);
  }
}

export class AddPolicyImpactDecorator extends SimulationDecorator {
  execute(metrics) {
    const result = super.execute(metrics);
    const adjusted = { ...result };
    Object.keys(adjusted).forEach((key) => {
      if (typeof adjusted[key] === "number") adjusted[key] = Number(adjusted[key].toFixed(2));
    });
    return adjusted;
  }
}

export class AddRandomEventDecorator extends SimulationDecorator {
  execute(metrics) {
    const result = super.execute(metrics);
    const chance = Math.random();
    if (chance < 0.2) {
      const keys = Object.keys(result).filter((key) => typeof result[key] === "number");
      if (keys.length > 0) {
        const randomKey = keys[Math.floor(Math.random() * keys.length)];
        result[randomKey] = Number((result[randomKey] * 0.9).toFixed(2));
      }
      result.event = "Unexpected disruption event";
    }
    return result;
  }
}
