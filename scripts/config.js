const path = require("path");

const config = {
  apiUrl: process.env.API_URL || "http://localhost:3000",
  defaultConcurrency: parseInt(process.env.BATCH_CONCURRENCY || "3"),
  logLevel: process.env.LOG_LEVEL || "info",
  outputDir: process.env.OUTPUT_DIR || path.join(__dirname, "..", "data", "output"),
};

module.exports = config;
