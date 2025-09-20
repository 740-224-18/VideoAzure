import React from "react";
import UploadVideo from "./components/UploadVideo";
import VideoList from "./components/VideoList";

function App() {
  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>Azure Video Indexer Dashboard</h1>
      <UploadVideo />
      <VideoList />
    </div>
  );
}


export default App;
