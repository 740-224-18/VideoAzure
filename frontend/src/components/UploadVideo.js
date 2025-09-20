import React, { useState } from "react";
import api from "../services/api";

function UploadVideo() {
  const [videoUrl, setVideoUrl] = useState("");

  const handleUpload = async () => {
    const res = await api.post("/videos/upload", { videoUrl });
    alert(`Video subido con ID: ${res.data.videoId}`);
  };

  return (
    <div>
      <h3>Subir Video</h3>
      <input
        type="text"
        placeholder="URL del video"
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
      />
      <button onClick={handleUpload}>Subir</button>
    </div>
  );
}

export default UploadVideo;
