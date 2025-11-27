import React, { useState } from "react";
import "./task.css";

const Task12 = () => {
  const [tasks, setTasks] = useState(["A", "B", "C"]);

  const removeLast = () => {
    setTasks(tasks.slice(0, -1));
  };

  return (
    <div className="task12-box">
      <h2>Task 12: Remove Last Item</h2>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>

      <button onClick={removeLast}>Remove Last</button>
    </div>
  );
};

export default Task12;
