import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { SimulationProvider } from "./context/SimulationContext.jsx";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <SimulationProvider>
        <App />
      </SimulationProvider>
    </AuthProvider>
  </React.StrictMode>
);
