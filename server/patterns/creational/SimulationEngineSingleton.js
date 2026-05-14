export class SimulationEngine {
  run(yearContext) {
    return yearContext;
  }
}

// Singleton Pattern: one shared simulation engine instance.
class SimulationEngineSingleton {
  static instance;

  static getInstance() {
    if (!SimulationEngineSingleton.instance) {
      SimulationEngineSingleton.instance = new SimulationEngine();
    }
    return SimulationEngineSingleton.instance;
  }
}

export default SimulationEngineSingleton;
