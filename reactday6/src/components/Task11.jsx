import React, { useState } from "react";
import "./task.css";

const Task11 = () => {
  const [tasks, setTasks] = useState(["Task 1"]);

  const addTask = () => {
    setTasks([...tasks, `New Task ${tasks.length + 1}`]);
  };

  return (
    <div className="task11-box">
      <h2>Task 11: Add Item to List</h2>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>

      <button onClick={addTask}>Add Task</button>
    </div>
  );
};

export default Task11;
