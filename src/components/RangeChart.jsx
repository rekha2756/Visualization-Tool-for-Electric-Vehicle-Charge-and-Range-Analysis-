import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function RangeChart({ range }) {
  // 🛑 Prevent crash if range is null/undefined
  if (!range) return null;

  const data = [
    { name: "Start", value: 0 },
    { name: "Estimated Range", value: range },
  ];

  return (
    <div style={{ width: "100%", height: 350, marginTop: "30px" }}>
      <h2>📊 Estimated Driving Range</h2>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#00c6ff"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RangeChart;