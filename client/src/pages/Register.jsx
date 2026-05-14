import { useState } from "react";
import Card from "../components/Card";

const Register = ({ onRegister, onSwitch, theme, onToggleTheme }) => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await onRegister(form);
    } catch (err) {
      setError(err?.response?.data?.message || "Unable to register.");
    }
  };

  return (
    <main className="auth-layout">
      <div className="auth-toolbar">
        <button className="btn btn-secondary" onClick={() => onToggleTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
      <Card className="auth-card-modern" title="Create Account">
        <p className="auth-subtitle">Global Crisis Simulation Platform</p>
        <form className="auth-form" onSubmit={submit}>
          <label>
            Name
            <input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} required />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
              required
            />
          </label>
          <label>
            Role
            <select value={form.role} onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}>
              <option value="student">Student</option>
              <option value="professor">Professor</option>
              <option value="researcher">Researcher</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          {error ? <p className="error-text">{error}</p> : null}
          <button className="btn btn-primary" type="submit">
            Register
          </button>
          <button type="button" className="btn btn-link" onClick={onSwitch}>
            Back to login
          </button>
        </form>
      </Card>
    </main>
  );
};

export default Register;