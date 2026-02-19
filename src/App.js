import React, { useState } from "react";
import axios from "axios";
import Controls from "./components/Controls";
import RangeChart from "./components/RangeChart";
import ChargingAnalysis from "./components/ChargingAnalysis";

function App() {
  const [result, setResult] = useState(null);

  const analyzeEV = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/analyze",
        data
      );
      setResult(response.data);
    } catch (error) {
      alert("Backend not running!");
    }
  };

  return (
    <div className="container">
      <h1>⚡ EV Charge & Range Analysis</h1>
      <Controls onAnalyze={analyzeEV} />
      {result && (
        <>
          <RangeChart range={result.estimatedRange} />
          <ChargingAnalysis time={result.chargingTime} />
        </>
      )}
    </div>
  );
}

export default App;