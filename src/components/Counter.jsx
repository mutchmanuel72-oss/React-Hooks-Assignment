import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  function handleDecrement() {
    setCount(count - 1);
  }

  function handleReset() {
    setCount(0);
  }

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>Counter</h2>
      <p>Current Count: {count}</p>

      <button style={{marginRight: "10px"}} onClick={handleIncrement}>Increment</button>
      <button style={{marginRight: "10px"}} onClick={handleDecrement}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default Counter;