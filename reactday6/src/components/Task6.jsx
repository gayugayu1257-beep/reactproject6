import React, { useState } from "react";
import "./task.css"; 

const Task6 = () => {
  const [name, setName] = useState("Guest");
  const [age, setAge] = useState(18);

  return (
    <div className="task6-box">
      <h2>Task 6: Multiple useState Hooks</h2>

      <p>Name: {name}</p>
      <p>Age: {age}</p>

      <button onClick={() => setName("Kumar")}>
        Update Name
      </button>

      <button onClick={() => setAge(age + 1)}>
        Increase Age
      </button>
    </div>
  );
};

export default Task6;
