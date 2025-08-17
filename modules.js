const fs = require('fs'); // fs is predefine module which will create a new file
fs.writeFileSync("ModuleSample.doc", "This is Module File\n We visited Beed");
// writeFileSync is a inbuilt function 

const os =require("os");
// console.log(os);

console.log(os.platform());
console.log(os.hostname());
console.log(os.release());
console.log(os.cpus());
