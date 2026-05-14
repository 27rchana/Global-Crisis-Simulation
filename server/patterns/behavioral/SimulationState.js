// State Pattern: simulation lifecycle state transitions.
export class InitializedState {
  next(context) {
    context.setState(new RunningState());
  }
  getName() {
    return "Initialized";
  }
}

export class RunningState {
  next(context) {
    context.setState(new CompletedState());
  }
  pause(context) {
    context.setState(new PausedState());
  }
  getName() {
    return "Running";
  }
}

export class PausedState {
  resume(context) {
    context.setState(new RunningState());
  }
  getName() {
    return "Paused";
  }
}

export class CompletedState {
  getName() {
    return "Completed";
  }
}

export class SimulationStateContext {
  constructor() {
    this.state = new InitializedState();
  }

  setState(state) {
    this.state = state;
  }

  getStateName() {
    return this.state.getName();
  }
}
