import React, { useState } from "react";
import "./task.css";

const Task8 = () => {
  const [text, setText] = useState("");

  return (
    <div className="task8-box">
      <h2>Task 8: Input Field with State</h2>

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>You typed: {text}</p>
    </div>
  );
};

export default Task8;
