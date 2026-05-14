// Observer Pattern: dashboard subscribers react to simulation updates.
export class SimulationSubject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  notify(data) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

export class DashboardObserver {
  constructor(onUpdate) {
    this.onUpdate = onUpdate;
  }

  update(data) {
    this.onUpdate(data);
  }
}
