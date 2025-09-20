import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function AnalysisChart({ analysis }) {
  if (!analysis) return null;

  const data = [
    { name: "Rostros", value: analysis.faces?.length || 0 },
    { name: "Escenas", value: analysis.scenes?.length || 0 },
    { name: "Palabras clave", value: analysis.keywords?.length || 0 },
    { name: "Duración (s)", value: analysis.duration || 0 }, // NUEVO
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF4444"]; // color para duración

  return (
    <PieChart width={500} height={350}>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={100}
        label
      >
        {data.map((entry, index) => (
          <Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
}

export default AnalysisChart;
