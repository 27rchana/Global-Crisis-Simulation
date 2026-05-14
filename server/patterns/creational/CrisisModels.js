export class BaseCrisisModel {
  constructor(metrics = {}) {
    this.metrics = { ...metrics };
  }

  applyPolicies() {
    return this.metrics;
  }
}

export class PandemicModel extends BaseCrisisModel {
  applyPolicies(policies) {
    const lockdown = Number(policies.lockdown || 0);
    const vaccination = Number(policies.vaccination || 0);
    const travelBan = Number(policies.travelBan || 0);
    const healthcareBudget = Number(policies.healthcareBudget || 0);

    return {
      infectionRate: Math.max(0, 60 - vaccination * 0.7 - lockdown * 0.4 - travelBan * 0.2),
      GDP: Math.max(100, 1000 - lockdown * 8 + healthcareBudget * 4),
      publicSatisfaction: Math.max(0, Math.min(100, 55 + vaccination * 0.3 - lockdown * 0.2)),
      hospitalCapacity: Math.max(0, Math.min(100, 40 + healthcareBudget * 0.5 - travelBan * 0.1))
    };
  }
}

export class ClimateModel extends BaseCrisisModel {
  applyPolicies(policies) {
    const carbonTax = Number(policies.carbonTax || 0);
    const renewableInvestment = Number(policies.renewableInvestment || 0);
    const industrialRestrictions = Number(policies.industrialRestrictions || 0);

    return {
      temperatureRise: Math.max(0, 3.2 - carbonTax * 0.01 - renewableInvestment * 0.012),
      employment: Math.max(0, 70 - industrialRestrictions * 0.25 + renewableInvestment * 0.2),
      GDP: Math.max(100, 1100 - carbonTax * 1.5 - industrialRestrictions * 1.8 + renewableInvestment * 2),
      environmentalScore: Math.max(0, Math.min(100, 35 + carbonTax * 0.4 + renewableInvestment * 0.5))
    };
  }
}

export class EconomicModel extends BaseCrisisModel {
  applyPolicies(policies) {
    const interestRate = Number(policies.interestRate || 0);
    const taxCuts = Number(policies.taxCuts || 0);
    const stimulusSpending = Number(policies.stimulusSpending || 0);

    return {
      inflation: Math.max(0, 9 - interestRate * 0.3 + stimulusSpending * 0.15),
      unemployment: Math.max(0, 12 - stimulusSpending * 0.2 + interestRate * 0.15),
      marketStability: Math.max(0, Math.min(100, 50 + interestRate * 0.8 + taxCuts * 0.2)),
      nationalDebt: Math.max(0, 75 + stimulusSpending * 0.5 - taxCuts * 0.2)
    };
  }
}

export class ConflictModel extends BaseCrisisModel {
  applyPolicies(policies) {
    const defenseBudget = Number(policies.defenseBudget || 0);
    const diplomacyEffort = Number(policies.diplomacyEffort || 0);
    const tradeSanctions = Number(policies.tradeSanctions || 0);

    return {
      stabilityIndex: Math.max(0, Math.min(100, 45 + defenseBudget * 0.3 + diplomacyEffort * 0.4 - tradeSanctions * 0.2)),
      tradeImpact: Math.max(0, 100 - tradeSanctions * 0.7),
      internationalRelationsScore: Math.max(0, Math.min(100, 40 + diplomacyEffort * 0.6 - tradeSanctions * 0.3))
    };
  }
}
