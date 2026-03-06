import { useState } from "react";
 
function Toggle() {
  const [isOn, setIsOn] = useState(false);
 
  const handleToggle = () => {
    setIsOn(prev => !prev);
  };
 
  return (
    <div>
      <h2>Status: {isOn ? "ON" : "OFF"}</h2>
      <button onClick={handleToggle}>Toggle</button>
    </div>
  );
}
 
export default Toggle;
 