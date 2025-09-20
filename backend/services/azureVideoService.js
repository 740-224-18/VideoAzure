const fs = require("fs");
const path = require("path");

exports.getVideoAnalysis = async (videoId) => {
  // Construye la ruta al archivo JSON según el id
  const filePath = path.join(__dirname, "../data/video.json"); 

  if (!fs.existsSync(filePath)) {
    throw new Error("Archivo JSON no encontrado");
  }

  const rawData = fs.readFileSync(filePath, "utf8");
  const analysis = JSON.parse(rawData);
  return analysis;
};
