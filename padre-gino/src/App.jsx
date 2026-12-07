//React.createElement(type, props,children)
//ReactDOM.createRoot() prepares a DOM container for React rendering

import React from "react";
import { createRoot } from "react-dom/client";
import { Pizza } from "./Pizza";

const App = () => {
  return (
    <div>
      <h1>Padre Gino's - Order now</h1>
      <Pizza name="Pepperoni" description="pep, cheese, n stuff"></Pizza>
      <Pizza name="Hawaiian" description="ham, pineapple, n stuf"></Pizza>
      <Pizza
        name="Americano"
        description="french fries, cheese, n stuff"
      ></Pizza>
    </div>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
