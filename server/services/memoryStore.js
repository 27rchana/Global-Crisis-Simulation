const db = {
  users: [],
  simulations: []
};

const randomId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export const memoryStore = {
  createUser(user) {
    const newUser = { ...user, _id: randomId(), createdAt: new Date() };
    db.users.push(newUser);
    return newUser;
  },
  findUserByEmail(email) {
    return db.users.find((user) => user.email === email) || null;
  },
  findAllUsers() {
    return [...db.users];
  },
  countUsers() {
    return db.users.length;
  },
  createSimulation(simulation) {
    const newSimulation = {
      ...simulation,
      _id: randomId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    db.simulations.push(newSimulation);
    return newSimulation;
  },
  findSimulationsByUserId(userId) {
    return db.simulations
      .filter((sim) => sim.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  findSimulationByIdForUser(id, userId) {
    return db.simulations.find((sim) => sim._id === id && sim.userId === userId) || null;
  },
  findManyByIdsForUser(ids, userId) {
    return db.simulations.filter((sim) => ids.includes(sim._id) && sim.userId === userId);
  },
  findAllSimulations() {
    return [...db.simulations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  countSimulations() {
    return db.simulations.length;
  },
  getLeaderboard(limit = 10) {
    return [...db.simulations].sort((a, b) => b.score - a.score).slice(0, limit);
  }
};
