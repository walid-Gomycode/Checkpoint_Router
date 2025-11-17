import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Home from "./Home";
import "./index.css";

/* lien react-bootstrap */
import "bootstrap/dist/css/bootstrap.min.css";

import MovieProvider from "./context/MovieContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <MovieProvider>
        <Home />
      </MovieProvider>
    </BrowserRouter>
  </React.StrictMode>
);
