const express = require("express");
const { uploadVideo, getVideoAnalysis } = require("../controllers/videoController");
const router = express.Router();
const { getVideoReport } = require("../controllers/videoController");
const { downloadSubtitles } = require("../controllers/videoController");

// Endpoint para descargar subtítulos
router.get("/subtitles/:id/:format", downloadSubtitles);

// Endpoint para generar reporte
router.get("/report/:id", getVideoReport);

// Subir video
router.post("/upload", uploadVideo);

// Consultar análisis JSON del video
router.get("/analysis/:id", getVideoAnalysis);

module.exports = router;
