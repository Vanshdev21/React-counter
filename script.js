import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function Counter() {
  let [count, setCount] = useState(0);

  function increment() {
    count++;
    setCount(count);
    console.log(count);
  }
  function decrement() {
    if (count > 0) {
      count--;
      setCount(count);
    }
    console.log(count);
  }
  console.log("Repeat");
  return (
    <div id="counter-container">
      <span id="count">{count}</span>

      <div className="buttons">
        <button id="decrement" onClick={decrement}>
          − Decrement
        </button>
        <button id="increment" onClick={increment}>
          + Increment
        </button>
      </div>
    </div>
  );
}

const root = createRoot(document.querySelector("#root"));

root.render(<Counter />);
