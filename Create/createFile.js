const fs = require("fs");
const path = require("path");
const createAndReadFolder = require("../Read/readFolder.js");

const createFile = (folderName, fileName, content) => {
    return createAndReadFolder(folderName).then(() => {
        const filePath = path.join(folderName, fileName);

        return new Promise((resolve) => {
            fs.writeFile(filePath, content, (err) => {
                err && console.error("Error creating file:", err);
                !err && console.log("File created successfully inside the folder!");
                resolve();
            });
        });
    });
}

module.exports = createFile;