const fs = require("fs");
const path = require("path");
const logger = require("./logger");

const fileTypes = {
  Images: [".jpg", ".png", ".jpeg"],
  Documents: [".pdf", ".docx", ".txt"],
  Archives: [".zip", ".rar"],
  Scripts: [".js", ".ts"]
};

module.exports = function organizeFiles(folderPath) {
  try {
    // Validation: path exists
    if (!fs.existsSync(folderPath)) {
      logger.error("Folder does not exist");
      return;
    }

    // Validation: is directory
    if (!fs.lstatSync(folderPath).isDirectory()) {
      logger.error("Provided path is not a directory");
      return;
    }

    const files = fs.readdirSync(folderPath);
    logger.info(`Found ${files.length} items in folder`);

    files.forEach((file) => {
      const fullPath = path.join(folderPath, file);

      // Skip directories
      if (fs.lstatSync(fullPath).isDirectory()) {
        logger.warn(`Skipped directory: ${file}`);
        return;
      }

      const ext = path.extname(file);
      let moved = false;

      for (let type in fileTypes) {
        if (fileTypes[type].includes(ext)) {
          const targetDir = path.join(folderPath, type);

          if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir);
            logger.info(`Created folder: ${type}`);
          }

          const targetPath = path.join(targetDir, file);

          if (fs.existsSync(targetPath)) {
            logger.warn(`File already exists, skipped: ${file}`);
            return;
          }

          fs.renameSync(fullPath, targetPath);
          logger.info(`Moved ${file} → ${type}`);
          moved = true;
          break;
        }
      }

      if (!moved) {
        logger.warn(`Unsupported file type: ${file}`);
      }
    });

    logger.info("File organization completed successfully");
  } catch (err) {
    logger.error(`Unexpected error: ${err.message}`);
  }
};
