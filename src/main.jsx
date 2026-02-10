import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { AppProvider } from "./context/AppContext";
import { CssBaseline, GlobalStyles } from "@mui/material"; // 👈 Import this

const globalStyles = (
  <GlobalStyles
    styles={{
      // 🔥 This forces the browser to ignore any default limits
      html: { width: "100%", height: "100%" },
      body: { width: "100%", height: "100%", margin: 0, padding: 0 },
      "#root": {
        width: "100% !important",
        height: "100% !important",
        maxWidth: "none !important",
        margin: "0 !important",
        padding: "0 !important",
        display: "flex", // Ensures the layout fills the height
        flexDirection: "column",
      },
    }}
  />
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider>
      <CssBaseline /> {/* Normalizes styles */}
      {globalStyles}  {/* 🔥 Injects the fix */}
      <App />
    </AppProvider>
  </React.StrictMode>
);