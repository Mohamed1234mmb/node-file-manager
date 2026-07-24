const fs = require("fs");
const createFolder = require("../Create/createFolder.js");

const createAndReadFolder = (folderName) => {
    return createFolder(folderName).then((path) => {
        fs.readdir(path, (err, file) => {
            err && (console.error("Wrong", err), process.exit());
            console.log("Files:", file);
        });
    });
}

module.exports = createAndReadFolder;