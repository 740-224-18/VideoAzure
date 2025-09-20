import React, { useState } from "react";
import api from "../services/api";
import AnalysisResult from "./AnalysisResult";

function VideoList() {
  const [videoId, setVideoId] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const getAnalysis = async () => {
    try {
      const res = await api.get(`/videos/analysis/${videoId}`);
      setAnalysis(res.data);
    } catch (error) {
      console.error(error);
      alert("Error al obtener el análisis");
    }
  };

  return (
    <div>
      <h3>Analizar Video</h3>
      <input
        type="text"
        placeholder="ID del video"
        value={videoId}
        onChange={(e) => setVideoId(e.target.value)}
      />
      <button onClick={getAnalysis}>Analizar</button>

      {analysis && (
        <>
          <AnalysisResult analysis={analysis} />
          <DownloadSubtitles videoId={videoId} />
        </>
      )}
    </div>
  );
}

function DownloadSubtitles({ videoId }) {
  const handleDownload = (format) => {
    window.open(
      `http://localhost:5000/api/videos/subtitles/${videoId}/${format}`,
      "_blank"
    );
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <button onClick={() => handleDownload("srt")}>Descargar SRT</button>
      <button onClick={() => handleDownload("vtt")}>Descargar VTT</button>
    </div>
  );
}

export default VideoList;
