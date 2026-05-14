import { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App = () => {
  const auth = useAuth();
  const [mode, setMode] = useState("login");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  if (!auth.isLoggedIn) {
    return mode === "login" ? (
      <Login onLogin={auth.login} onSwitch={() => setMode("register")} theme={theme} onToggleTheme={setTheme} />
    ) : (
      <Register onRegister={auth.register} onSwitch={() => setMode("login")} theme={theme} onToggleTheme={setTheme} />
    );
  }

  return <Dashboard user={auth.user} onLogout={auth.logout} theme={theme} onToggleTheme={setTheme} />;
};

export default App;
