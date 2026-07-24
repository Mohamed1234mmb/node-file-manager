const fs = require("fs").promises;
const path = require("path");
const createFile = require("../Create/createFile.js");

const createAndRead = (folderName, fileName, content) => {
    return createFile(folderName, fileName, content).then(() => {
        const filePath = path.join(folderName, fileName);

        return fs.readFile(filePath, "utf8")
            .then((data) => console.log("File Content:", data))
            .catch((err) => (console.error("Error reading file:", err), process.exit()));
    });
}

module.exports = createAndRead;