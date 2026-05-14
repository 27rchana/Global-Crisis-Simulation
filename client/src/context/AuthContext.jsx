import { createContext, useContext, useMemo, useState } from "react";
import api from "../hooks/useApi";

const AuthContext = createContext(null);

const userFromStorage = () => {
  const raw = localStorage.getItem("gcs_user");
  return raw ? JSON.parse(raw) : null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(userFromStorage());

  const auth = useMemo(
    () => ({
      user,
      isLoggedIn: Boolean(user),
      async login(email, password) {
        const { data } = await api.post("/auth/login", { email, password });
        localStorage.setItem("gcs_token", data.token);
        localStorage.setItem("gcs_user", JSON.stringify(data.user));
        setUser(data.user);
      },
      async register(payload) {
        const { data } = await api.post("/auth/register", payload);
        localStorage.setItem("gcs_token", data.token);
        localStorage.setItem("gcs_user", JSON.stringify(data.user));
        setUser(data.user);
      },
      logout() {
        localStorage.removeItem("gcs_token");
        localStorage.removeItem("gcs_user");
        setUser(null);
      }
    }),
    [user]
  );

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
