import React, { useState } from "react";

const Task5 = () => {
  const [name, setName] = useState("Guest"); // initial name

  return (
    <div className="task-box">
      <h2>Task 5: useState with Strings</h2>

      <p>User Name: {name}</p>

      <button onClick={() => setName("Kumar")}>
        Update Name
      </button>
    </div>
  );
};

export default Task5;
