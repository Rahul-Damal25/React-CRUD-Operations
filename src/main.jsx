import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provide } from "../Store/Store.jsx";
import { BrowserRouter } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provide>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provide>
  </StrictMode>,
);
