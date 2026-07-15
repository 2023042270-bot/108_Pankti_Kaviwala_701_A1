const fs = require("fs");

fs.writeFileSync("sample.txt", "Hello, Node.js!");

const data = fs.readFileSync("sample.txt", "utf8");
console.log("File Content:", data);

fs.appendFileSync("sample.txt", "\nWelcome to FS module!");

fs.renameSync("sample.txt", "newfile.txt");

if (fs.existsSync("newfile.txt")) {
    console.log("File exists.");
}

const stats = fs.statSync("newfile.txt");
console.log("File Size:", stats.size, "bytes");

fs.copyFileSync("newfile.txt", "copy.txt");

fs.unlinkSync("copy.txt");
console.log("Copy file deleted.");