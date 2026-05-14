import Simulation from "../models/Simulation.js";
import dbSingleton from "../config/dbSingleton.js";
import { memoryStore } from "./memoryStore.js";
import { CrisisFactory } from "../patterns/creational/CrisisFactory.js";
import { SimulationBuilder } from "../patterns/creational/SimulationBuilder.js";
import { SimulationPrototype } from "../patterns/creational/SimulationPrototype.js";
import SimulationEngineSingleton from "../patterns/creational/SimulationEngineSingleton.js";
import { PremiumSimulationProxy } from "../patterns/structural/PremiumSimulationProxy.js";
import { SimulationFacade } from "../patterns/structural/SimulationFacade.js";
import {
  AddPolicyImpactDecorator,
  AddRandomEventDecorator,
  BaseSimulationExecutor
} from "../patterns/structural/SimulationDecorators.js";
import {
  AggressivePolicyStrategy,
  BalancedPolicyStrategy,
  ConservativePolicyStrategy
} from "../patterns/behavioral/Strategies.js";
import { EventManager, PolicyManager, SimulationMediator } from "../patterns/behavioral/SimulationMediator.js";
import { SimulationStateContext } from "../patterns/behavioral/SimulationState.js";
import { DashboardObserver, SimulationSubject } from "../patterns/behavioral/SimulationObserver.js";
import { ApplyPolicyCommand, UndoPolicyCommand } from "../patterns/behavioral/PolicyCommands.js";
import { City, Country, State } from "../patterns/structural/CountryComposite.js";

const chooseStrategy = (difficulty) => {
  switch (difficulty) {
    case "aggressive":
      return new AggressivePolicyStrategy();
    case "conservative":
      return new ConservativePolicyStrategy();
    default:
      return new BalancedPolicyStrategy();
  }
};

class SimulationRunnerService {
  async run(payload, user) {
    const builder = new SimulationBuilder()
      .setCountry(payload.country)
      .setDuration(Number(payload.duration || 10))
      .setDifficulty(payload.difficulty || "balanced")
      .setCrisisType(payload.crisisType)
      .setPolicies(payload.policies || {});

    const builtConfig = builder.build();
    const prototype = new SimulationPrototype(builtConfig);
    const config = prototype.clone();

    const proxy = new PremiumSimulationProxy(user, (cfg) => cfg);
    const safeConfig = proxy.run(config);

    const model = CrisisFactory.create(safeConfig.crisisType);
    const mediator = new SimulationMediator(new PolicyManager(), new EventManager(), model);
    const stateContext = new SimulationStateContext();
    const subject = new SimulationSubject();
    const engine = SimulationEngineSingleton.getInstance();
    const strategy = chooseStrategy(safeConfig.difficulty);
    const policyTarget = { policies: { ...safeConfig.policies } };
    const applyPolicyCommand = new ApplyPolicyCommand(policyTarget, safeConfig.policies);
    applyPolicyCommand.execute();

    const countryNode = new Country(safeConfig.country);
    const defaultState = new State("State-01");
    defaultState.add(new City("City-01"));
    countryNode.add(defaultState);

    const history = [];
    const streamBuffer = [];
    subject.subscribe(
      new DashboardObserver((snapshot) => {
        streamBuffer.push(snapshot);
      })
    );
    stateContext.state.next(stateContext);

    for (let year = 1; year <= safeConfig.duration; year += 1) {
      const mediatedMetrics = mediator.processYear(policyTarget.policies);
      const strategicMetrics = strategy.apply(mediatedMetrics);
      const decorated = new AddRandomEventDecorator(new AddPolicyImpactDecorator(new BaseSimulationExecutor())).execute(
        strategicMetrics
      );
      const withCompositeImpact = Object.fromEntries(
        Object.entries(decorated).map(([key, value]) => [
          key,
          typeof value === "number" ? Number(countryNode.calculateImpact(value).toFixed(2)) : value
        ])
      );
      const yearlyMetrics = engine.run(withCompositeImpact);

      history.push({ year, metrics: yearlyMetrics, event: yearlyMetrics.event || null });
      subject.notify({ year, metrics: yearlyMetrics });
    }

    stateContext.state.next(stateContext);
    new UndoPolicyCommand(policyTarget, applyPolicyCommand.previous).execute();

    const finalMetrics = history[history.length - 1]?.metrics || {};
    const score = Object.values(finalMetrics)
      .filter((v) => typeof v === "number")
      .reduce((acc, v) => acc + v, 0);

    const payloadToSave = {
      userId: user.id,
      crisisType: safeConfig.crisisType,
      country: safeConfig.country,
      duration: safeConfig.duration,
      policies: safeConfig.policies,
      results: { finalMetrics, history },
      score: Number(score.toFixed(2))
    };

    const saved = dbSingleton.isMemoryMode() ? memoryStore.createSimulation(payloadToSave) : await Simulation.create(payloadToSave);

    const facade = new SimulationFacade(this);
    const resultObject = typeof saved.toObject === "function" ? saved.toObject() : saved;
    return { ...resultObject, report: facade.generateReport(resultObject), stream: streamBuffer };
  }
}

export default new SimulationRunnerService();
