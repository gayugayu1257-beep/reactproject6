import React, { useState } from "react";

const Task3 = () => {
  const [count, setCount] = useState(0); // counter starts at 0

  return (
    <div className="task-box">
      <h2>Task 3: useState Counter</h2>

      <p>Current Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};

export default Task3;
