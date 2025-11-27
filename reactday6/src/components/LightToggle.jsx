import React, { useState } from "react";
import "./style.css";

function LightToggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className={isOn ? "light-mode" : "dark-mode"}>
      <div className="box">
        <h2>Light Toggle</h2>

        <button className="toggle-btn" onClick={() => setIsOn(!isOn)}>
          {isOn ? "Light OFF" : "Light ON"}
        </button>

        <p className="status">
          {isOn ? "💡 Light is ON" : "⚫ Light is OFF"}
        </p>
      </div>
    </div>
  );
}

export default LightToggle;



