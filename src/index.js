#!/usr/bin/env node

const path = require("path");
const organizeFiles = require("./organizer");
const logger = require("./logger");

const inputPath = process.argv[2];

if (!inputPath) {
  logger.error("No folder path provided");
  process.exit(1);
}

const resolvedPath = path.resolve(inputPath);
logger.info(`Starting file organization for: ${resolvedPath}`);

organizeFiles(resolvedPath);
