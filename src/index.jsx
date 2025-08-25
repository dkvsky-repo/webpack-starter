import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/styles.css"; // or main Tailwind import

const root = createRoot(document.getElementById("root"));
root.render(<App />);
