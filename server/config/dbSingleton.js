import mongoose from "mongoose";

class DatabaseSingleton {
  static instance;

  constructor() {
    if (DatabaseSingleton.instance) {
      return DatabaseSingleton.instance;
    }
    this.connected = false;
    this.mode = "mongo";
    DatabaseSingleton.instance = this;
  }

  async connect(uri) {
    if (this.connected) return mongoose.connection;
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      this.mode = "mongo";
    } catch {
      this.mode = "memory";
      console.warn("MongoDB unavailable, using in-process memory store fallback.");
    }
    this.connected = true;
    return this.mode === "mongo" ? mongoose.connection : null;
  }

  isMemoryMode() {
    return this.mode === "memory";
  }
}

export default new DatabaseSingleton();
