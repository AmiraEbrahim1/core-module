// Assignment 2 - Part 1: Node.js Core Modules
// Run: node part1/index.js   (or: npm run part1)

const path = require("path");
const fs = require("fs");
const os = require("os");
const zlib = require("zlib");
const EventEmitter = require("events");
const { pipeline } = require("stream");

// 1. Log the current file path and directory
function logCurrentPath() {
  console.log({ File: __filename, Dir: __dirname });
}

// 2. Take a file path and return its file name
function getFileName(filePath) {
  return path.basename(filePath);
}

// 3. Build a path from an object
function buildPath(pathObject) {
  return path.format(pathObject);
}

// 4. Return the file extension from a given path
function getFileExtension(filePath) {
  return path.extname(filePath);
}

// 5. Parse a path and return its name and ext
function parsePath(filePath) {
  const { name, ext } = path.parse(filePath);
  return { Name: name, Ext: ext };
}

// 6. Check whether a path is absolute
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}

// 7. Join multiple segments
function joinSegments(...segments) {
  return path.join(...segments);
}

// 8. Resolve a relative path to an absolute one
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}

// 9. Join two paths
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}

// 10. Delete a file asynchronously
function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) return console.log(`Error deleting file: ${err.message}`);
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}

// 11. Create a folder synchronously
function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    return "Success";
  } catch (err) {
    return `Error: ${err.message}`;
  }
}

// 12 & 13. Event emitter with "start" and custom "login" events
const myEmitter = new EventEmitter();

myEmitter.on("start", () => {
  console.log("Welcome event triggered!");
});

myEmitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

// 14. Read a file synchronously and log its contents
function readFileSync(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  console.log(content);
  return content;
}

// 15. Write asynchronously to a file
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) return console.log(`Error writing file: ${err.message}`);
    console.log(`Content written to ${path.basename(filePath)}`);
  });
}

// 16. Check if a path (directory or file) exists
function pathExists(targetPath) {
  return fs.existsSync(targetPath);
}

// 17. Return the OS platform and CPU architecture
function getSystemInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}

// 18. Read a file in chunks with a readable stream and log each chunk
function readInChunks(filePath) {
  const readStream = fs.createReadStream(filePath, {
    encoding: "utf8",
    highWaterMark: 16 * 1024, // 16 KB per chunk
  });
  let count = 0;
  readStream.on("data", (chunk) => {
    count++;
    console.log(`--- Chunk ${count} (${chunk.length} chars) ---`);
    console.log(chunk);
  });
  readStream.on("end", () => console.log(`Finished reading ${count} chunks.`));
  readStream.on("error", (err) => console.log(`Error: ${err.message}`));
}

// 19. Copy content from one file to another using readable & writable streams
function copyWithStreams(sourcePath, destPath) {
  const readStream = fs.createReadStream(sourcePath);
  const writeStream = fs.createWriteStream(destPath);

  readStream.on("data", (chunk) => {
    writeStream.write(chunk);
  });
  readStream.on("end", () => {
    writeStream.end();
  });
  writeStream.on("finish", () => {
    console.log("File copied using streams");
  });
  readStream.on("error", (err) => console.log(`Error: ${err.message}`));
}

// 20. Pipeline: read a file -> compress it -> write it to another file
function compressFile(sourcePath, destPath) {
  pipeline(
    fs.createReadStream(sourcePath),
    zlib.createGzip(),
    fs.createWriteStream(destPath),
    (err) => {
      if (err) return console.log(`Pipeline failed: ${err.message}`);
      console.log(`File compressed: ${path.basename(destPath)}`);
    }
  );
}

// ---------------- Demo / test calls ----------------
const here = (file) => path.join(__dirname, file);

console.log("1.");
logCurrentPath();

console.log("2.", getFileName("/user/files/report.pdf"));
console.log("3.", buildPath({ dir: "/folder", name: "app", ext: ".js" }));
console.log("4.", getFileExtension("/docs/readme.md"));
console.log("5.", parsePath("/home/app/main.js"));
console.log("6.", isAbsolutePath("/home/user/file.txt"));
console.log("7.", joinSegments("src", "components", "App.js"));
console.log("8.", resolvePath("./index.js"));
console.log("9.", joinTwoPaths("/folder1", "folder2/file.txt"));

console.log("11.", createFolderSync(here("newFolder")));

console.log("12.");
myEmitter.emit("start");
console.log("13.");
myEmitter.emit("login", "Ahmed");

console.log("14.");
readFileSync(here("notes.txt"));

console.log("16.", pathExists(here("notes.txt")));
console.log("17.", getSystemInfo());

// Async tasks (their output appears after the sync logs above)
// 10: create a temp file first, then delete it asynchronously
fs.writeFileSync(here("file.txt"), "temporary file to delete");
deleteFileAsync(here("file.txt"));

writeFileAsync(here("async.txt"), "Async save"); // 15
readInChunks(here("big.txt")); // 18
copyWithStreams(here("source.txt"), here("dest.txt")); // 19
compressFile(here("data.txt"), here("data.txt.gz")); // 20

module.exports = {
  logCurrentPath,
  getFileName,
  buildPath,
  getFileExtension,
  parsePath,
  isAbsolutePath,
  joinSegments,
  resolvePath,
  joinTwoPaths,
  deleteFileAsync,
  createFolderSync,
  myEmitter,
  readFileSync,
  writeFileAsync,
  pathExists,
  getSystemInfo,
  readInChunks,
  copyWithStreams,
  compressFile,
};
