// Command Pattern: encapsulates apply/undo policy operations.
export class ApplyPolicyCommand {
  constructor(target, nextPolicies) {
    this.target = target;
    this.nextPolicies = nextPolicies;
    this.previous = {};
  }

  execute() {
    this.previous = { ...this.target.policies };
    this.target.policies = { ...this.target.policies, ...this.nextPolicies };
    return this.target.policies;
  }
}

export class UndoPolicyCommand {
  constructor(target, previousPolicies) {
    this.target = target;
    this.previousPolicies = previousPolicies;
  }

  execute() {
    this.target.policies = { ...this.previousPolicies };
    return this.target.policies;
  }
}
