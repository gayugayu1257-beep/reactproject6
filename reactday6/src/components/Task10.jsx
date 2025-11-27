import React, { useState } from "react";
import "./task.css";

const Task10 = () => {
  const [tasks, setTasks] = useState(["Task A", "Task B"]);

  return (
    <div className="task10-box">
      <h2>Task 10: State with Arrays</h2>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Task10;
