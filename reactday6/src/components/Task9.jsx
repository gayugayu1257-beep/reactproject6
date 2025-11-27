import React, { useState } from "react";
import "./task.css";

const Task9 = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="task9-box">
      <h2>Task 9: Reset Counter</h2>

      <p>Counter: {count}</p>

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};

export default Task9;
