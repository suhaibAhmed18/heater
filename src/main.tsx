import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// FONTS — docs/design.md §2. Display: Barlow 600/700 (headings, prices, buttons, nav).
// Body: Open Sans Variable (wght axis). Self-hosted; unicode-range means only the latin subset
// is actually downloaded. No runtime third-party requests.
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@fontsource-variable/open-sans/wght.css";
import "@/styles/index.css";
import { App } from "@/router";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("#root missing from index.html");

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
