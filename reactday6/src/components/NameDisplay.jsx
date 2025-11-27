import React, { useState } from "react";

function NameDisplay() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Name Display</h2>
      <input
        type="text"
        placeholder="Type your name..."
        onChange={(e) => setName(e.target.value)}
      />

      <p>Your Name: {name}</p>
    </div>
  );
}

export default NameDisplay;
