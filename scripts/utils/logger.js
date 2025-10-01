const LOG_LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };
const currentLevel = LOG_LEVELS[process.env.LOG_LEVEL || "info"];

function log(level, ...args) {
  if (LOG_LEVELS[level] >= currentLevel) {
    const prefix = `[${new Date().toISOString()}] [${level.toUpperCase()}]`;
    console[level === "error" ? "error" : "log"](prefix, ...args);
  }
}

module.exports = {
  debug: (...args) => log("debug", ...args),
  info: (...args) => log("info", ...args),
  warn: (...args) => log("warn", ...args),
  error: (...args) => log("error", ...args),
};
