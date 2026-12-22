import React from "react";
import {createRoot, hydrateRoot} from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";
import "./styles/components.css";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The production build prerenders the page into #root (scripts/prerender.js),
// so hydrate it; the dev server serves an empty #root, so render from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
