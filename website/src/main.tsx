import { startLandingAnalytics } from "./landingAnalytics";
import React from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import App from "./App";
import "./styles/global.css";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>,
);

if (import.meta.env.PROD) {
  startLandingAnalytics(import.meta.env.VITE_GA_MEASUREMENT_ID);
}
