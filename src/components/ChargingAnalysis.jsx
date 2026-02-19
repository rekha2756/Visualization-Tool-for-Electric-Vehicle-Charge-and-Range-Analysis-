import React from "react";

function ChargingAnalysis({ time }) {
  return (
    <div className="card">
      <h3>Charging Time</h3>
      <p>{time} hours to full charge</p>
    </div>
  );
}

export default ChargingAnalysis;