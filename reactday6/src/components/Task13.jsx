import React, { useState } from "react";
import "./task.css";

const Task13 = () => {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="task13-box">
      <h2>Task 13: Conditional Rendering</h2>

      {tasks.length === 0 ? (
        <p>List is empty</p>
      ) : (
        <ul>
          {tasks.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Task13;
