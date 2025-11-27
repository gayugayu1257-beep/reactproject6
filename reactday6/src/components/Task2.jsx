import React from "react";

const Task2 = () => {
  return (
    <div className="task-box">
      <h2>Task 2: State vs Props</h2>

      <ul>
        <li><strong>State</strong> is mutable — it can change inside the component.</li>
        <li><strong>Props</strong> are immutable — they cannot be changed by the component.</li>
        <li><strong>State</strong> is managed within the component, while <strong>props</strong> are passed from parent to child.</li>
      </ul>
    </div>
  );
};

export default Task2;
