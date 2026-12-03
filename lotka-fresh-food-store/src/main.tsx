import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/lalezar/400.css";
import "@fontsource-variable/vazirmatn";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
