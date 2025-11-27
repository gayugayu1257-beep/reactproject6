import React, { useState } from "react";

const Task4 = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="task-box">
      <h2>Task 4: Increment Counter</h2>

      <p>Counter Value: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Click to Increment
      </button>
    </div>
  );
};

export default Task4;
