import React from "react";
import AnalysisChart from "./AnalysisChart";

function AnalysisResult({ analysis }) {
  return (
    <div>
      <h4>Resultados de Análisis</h4>

      {/* Gráfico visual */}
      <AnalysisChart analysis={analysis} />
    </div>
  );
}

export default AnalysisResult;
