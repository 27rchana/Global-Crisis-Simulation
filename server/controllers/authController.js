import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import dbSingleton from "../config/dbSingleton.js";
import { memoryStore } from "../services/memoryStore.js";

const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role, premium: user.premium }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = dbSingleton.isMemoryMode() ? memoryStore.findUserByEmail(email) : await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = dbSingleton.isMemoryMode()
      ? memoryStore.createUser({ name, email, password: hashed, role, premium: false })
      : await User.create({ name, email, password: hashed, role });
    const token = createToken(user);

    return res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, premium: user.premium }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = dbSingleton.isMemoryMode() ? memoryStore.findUserByEmail(email) : await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const token = createToken(user);
    return res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, premium: user.premium }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
