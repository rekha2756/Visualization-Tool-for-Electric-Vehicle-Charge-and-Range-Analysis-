import React, { useState } from "react";

function Controls({ onAnalyze }) {
  const [battery, setBattery] = useState(80);
  const [speed, setSpeed] = useState(60);
  const [weather, setWeather] = useState("normal");
  const [chargerType, setChargerType] = useState("fast");

  const handleSubmit = () => {
    onAnalyze({ battery, speed, weather, chargerType });
  };

  return (
    <div className="card">
      <h3>Enter EV Details</h3>

      <div>
        Battery %:
        <input
          type="number"
          value={battery}
          onChange={(e) => setBattery(e.target.value)}
        />
      </div>

      <div>
        Speed (km/h):
        <input
          type="number"
          value={speed}
          onChange={(e) => setSpeed(e.target.value)}
        />
      </div>

      <div>
        Weather:
        <select onChange={(e) => setWeather(e.target.value)}>
          <option value="normal">Normal</option>
          <option value="hot">Hot</option>
          <option value="cold">Cold</option>
        </select>
      </div>

      <div>
        Charger Type:
        <select onChange={(e) => setChargerType(e.target.value)}>
          <option value="fast">Fast</option>
          <option value="slow">Slow</option>
        </select>
      </div>

      <button onClick={handleSubmit}>Analyze</button>
    </div>
  );
}

export default Controls;