// Strategy Pattern: interchangeable metric adjustment algorithms.
export class AggressivePolicyStrategy {
  apply(metrics) {
    return this.#scale(metrics, 1.08);
  }

  #scale(metrics, factor) {
    return Object.fromEntries(
      Object.entries(metrics).map(([key, value]) => [key, typeof value === "number" ? value * factor : value])
    );
  }
}

export class BalancedPolicyStrategy {
  apply(metrics) {
    return this.#scale(metrics, 1);
  }

  #scale(metrics, factor) {
    return Object.fromEntries(
      Object.entries(metrics).map(([key, value]) => [key, typeof value === "number" ? value * factor : value])
    );
  }
}

export class ConservativePolicyStrategy {
  apply(metrics) {
    return this.#scale(metrics, 0.94);
  }

  #scale(metrics, factor) {
    return Object.fromEntries(
      Object.entries(metrics).map(([key, value]) => [key, typeof value === "number" ? value * factor : value])
    );
  }
}
