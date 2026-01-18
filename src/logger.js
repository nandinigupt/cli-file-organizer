const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "..", "logs.txt");

function log(type, message) {
  const timestamp = new Date().toISOString();
  const entry = `[${timestamp}] [${type}] ${message}\n`;

  console.log(entry.trim());
  fs.appendFileSync(logFile, entry);
}

module.exports = {
  info: (msg) => log("INFO", msg),
  warn: (msg) => log("WARN", msg),
  error: (msg) => log("ERROR", msg),
};
