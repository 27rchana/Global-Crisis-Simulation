import { useState } from "react";
import Card from "../components/Card";

const Login = ({ onLogin, onSwitch, theme, onToggleTheme }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await onLogin(email, password);
    } catch (err) {
      setError(err?.response?.data?.message || "Unable to login.");
    }
  };

  return (
    <main className="auth-layout">
      <div className="auth-toolbar">
        <button className="btn btn-secondary" onClick={() => onToggleTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
      <Card className="auth-card-modern" title="Sign In">
        <p className="auth-subtitle">Global Crisis Simulation Platform</p>
        <form className="auth-form" onSubmit={submit}>
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </label>
          {error ? <p className="error-text">{error}</p> : null}
          <button className="btn btn-primary" type="submit">
            Login
          </button>
          <button type="button" className="btn btn-link" onClick={onSwitch}>
            Create account
          </button>
        </form>
      </Card>
    </main>
  );
};

export default Login;
