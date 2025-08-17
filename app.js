console.log("Node is execurting from here");

function namaskar(a){
    console.log(`Namaskar ${a}`);
}

namaskar("India");

var fs = require('fs');
fs.writeFileSync("Rakesh_Shah.txt", "Hi This is our first file");