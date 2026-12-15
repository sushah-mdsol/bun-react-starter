import { StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { App } from "./App";

const container = document.getElementById("root");
if (!container) throw new Error("Missing #root element");

const hotData: { root?: Root } = import.meta.hot.data;
hotData.root ??= createRoot(container);
hotData.root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
