import React, { useState } from "react";

const Task7 = () => {
  const [isVisible, setIsVisible] = useState(true);

  const toggleValue = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="task-box">
      <h2>Task 7: Toggle Boolean State</h2>

      <p>Current Value: {isVisible ? "TRUE" : "FALSE"}</p>

      <button onClick={toggleValue}>
        Toggle
      </button>
    </div>
  );
};

export default Task7;
