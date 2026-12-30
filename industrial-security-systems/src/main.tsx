import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import UIkit from "uikit";
import Icons from "uikit/dist/js/uikit-icons";
import "./index.css";
import App from "./App";

// eslint-disable-next-line react-hooks/rules-of-hooks
UIkit.use(Icons);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
