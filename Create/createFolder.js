const fs = require("fs").promises;

const createFolder = (folderName) => {
    return fs.mkdir(folderName).then(() => {
        console.log("Folder created successfully");
        return folderName
    }).catch(err => {
        const isExist = err.code === 'EEXIST';

        isExist && console.log('Folder already exists.');
        !isExist && console.error("Error", err);
        return folderName;
    });
}

module.exports = createFolder;