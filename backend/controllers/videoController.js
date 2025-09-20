const fs = require("fs");
const path = require("path");
const ExcelJS = require("exceljs");
const azureVideoService = require("../services/azureVideoService");

exports.getVideoReport = async (req, res) => {
  try {
    const { id } = req.params;
    const analysis = await azureVideoService.getVideoAnalysis(id);

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Reporte Video");

    // Definir columnas
    sheet.columns = [
      { header: "Métrica", key: "metric", width: 30 },
      { header: "Valor", key: "value", width: 50 },
    ];

    // Agregar métricas
    sheet.addRow({ metric: "Cantidad de rostros", value: analysis.faces?.length || 0 });
    sheet.addRow({ metric: "Cantidad de escenas", value: analysis.scenes?.length || 0 });
    sheet.addRow({ metric: "Duración total (s)", value: analysis.duration || 0 });

    // Palabras clave
    const keywords = analysis.keywords?.map(k => k.name).join(", ") || "Ninguna";
    sheet.addRow({ metric: "Palabras clave", value: keywords });

    // Configurar headers para descargar
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", `attachment; filename=report_${id}.xlsx`);

    await workbook.xlsx.write(res);
    res.end();

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

exports.downloadSubtitles = async (req, res) => {
  try {
    const { id, format } = req.params;
    
    // Aquí puedes usar Video Indexer real o un archivo local de prueba
    // Para desarrollo, usamos un archivo mock:
    const subtitleFile = path.join(__dirname, "..", "data", `video.${format}`);

    if (!fs.existsSync(subtitleFile)) {
      return res.status(404).json({ error: "Archivo de subtítulos no encontrado" });
    }

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=subtitles_${id}.${format}`
    );
    res.setHeader("Content-Type", "text/plain");

    fs.createReadStream(subtitleFile).pipe(res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

exports.uploadVideo = async (req, res) => {
  try {
    const { videoUrl } = req.body;
    const videoId = await azureVideoService.uploadVideo(videoUrl);
    res.json({ success: true, videoId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getVideoAnalysis = async (req, res) => {
  try {
    const { id } = req.params;
    const analysis = await azureVideoService.getVideoAnalysis(id);
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
