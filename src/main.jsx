import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Card from "./components/Card";
import ToDo from "./components/ToDo";

const arbitraryElement = <h1>This is an arbitrary h1-element.</h1>;
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {arbitraryElement}
    <ToDo />
    <Card />
  </StrictMode>
);
