// Mediator Pattern: coordinates policy manager, event manager, and crisis model.
export class SimulationMediator {
  constructor(policyManager, eventManager, crisisModel) {
    this.policyManager = policyManager;
    this.eventManager = eventManager;
    this.crisisModel = crisisModel;
  }

  processYear(inputPolicies) {
    const policies = this.policyManager.normalize(inputPolicies);
    const metrics = this.crisisModel.applyPolicies(policies);
    return this.eventManager.apply(metrics);
  }
}

export class PolicyManager {
  normalize(policies) {
    return Object.fromEntries(Object.entries(policies || {}).map(([key, value]) => [key, Number(value || 0)]));
  }
}

export class EventManager {
  apply(metrics) {
    if (Math.random() < 0.3) {
      const keys = Object.keys(metrics).filter((key) => typeof metrics[key] === "number");
      if (keys.length) {
        const key = keys[Math.floor(Math.random() * keys.length)];
        return { ...metrics, [key]: Number((metrics[key] * 0.93).toFixed(2)), event: `Event impacted ${key}` };
      }
    }
    return { ...metrics, event: null };
  }
}
