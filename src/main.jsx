import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "@fontsource-variable/anybody/wdth.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./index.css";
import App from "./App.jsx";
import PreferencesProvider from "./context/PreferencesProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PreferencesProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PreferencesProvider>
  </StrictMode>,
);
