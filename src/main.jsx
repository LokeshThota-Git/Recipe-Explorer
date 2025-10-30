import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Suppress React Router v7 warnings
window.ReactRouterWarningSuppressed = true;

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<App />);
} else {
  console.error("Root element #root not found");
}
