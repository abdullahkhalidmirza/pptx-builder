#!/usr/bin/env node

const path = require("path");
const fs = require("fs");
const Module = require("module");

const inputFile = process.argv[2];

if (!inputFile) {
  console.error("Usage: pptx-builder <your-presentation-file.js>");
  process.exit(1);
}

const filePath = path.resolve(process.cwd(), inputFile);

if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(1);
}

// Force pptxgenjs to resolve from pptx-builder's own node_modules
const pkgDir = path.join(__dirname, "node_modules");
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  if (request === "pptxgenjs") {
    return originalResolve(path.join(pkgDir, "pptxgenjs"), ...args);
  }
  return originalResolve(request, ...args);
};

require(filePath);