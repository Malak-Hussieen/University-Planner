import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@/app/providers/ThemeProvider";
import { TimerProvider } from "@/app/providers/TimerProvider";
import App from "@/app/App";
import "@/styles/globals.css";

// Provider order matters:
// ThemeProvider → injects CSS vars onto <html> before any paint
// TimerProvider → singleton tick available everywhere below
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <TimerProvider>
        <App />
      </TimerProvider>
    </ThemeProvider>
  </React.StrictMode>
);
