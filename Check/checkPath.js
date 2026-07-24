const fs = require("fs");

const actions = {
    "true": (pathName) => console.log(`Existing: "${pathName}"`),
    "false": (pathName) => console.log(`No existing: "${pathName}"`),
};

function checkPath(pathName) {
    let isFind = fs.existsSync(pathName);
    return actions[isFind](pathName);
}

module.exports = checkPath;