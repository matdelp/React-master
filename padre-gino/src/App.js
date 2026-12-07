//React.createElement(type, props,children)
//ReactDOM.createRoot() prepares a DOM container for React rendering

import React from "react";
import { createRoot } from "react-dom/client";

const Pizza = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.name),
    React.createElement("p", {}, props.description),
  ]);
};

const App = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "Padre Gino's"),
    React.createElement(Pizza, {
      name: "The Pepperoni pizza",
      description: "some dope pizza",
    }),
    React.createElement(Pizza, {
      name: "The Americano pizza",
      description: "French fries and hot dogs",
    }),
    React.createElement(Pizza, {
      name: "The Hawaiian pizza",
      description: "Pinapple and ham",
    }),
    React.createElement(Pizza, {
      name: "The Veggie pizza",
      description: "full of greens",
    }),
    React.createElement(Pizza, {
      name: "The Dessert pizza",
      description: "Banana & chocolate",
    }),
  ]);
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(React.createElement(App));
