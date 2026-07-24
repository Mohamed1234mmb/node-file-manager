const createAndRead = require("./Read/readFile.js");
const checkPath = require("./Check/checkPath.js");

checkPath("./file2");
createAndRead("./file2", "hello.txt", "text1");