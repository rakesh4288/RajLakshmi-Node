const http = require("http"); // this is a core module which will help to create or Handle the Server

http.createServer((reqest, response) => {
    // response.write("Hello Sir\n");
    // We can also pass the HTML as well
    response.write("<div><h4>Shrimant Dagdushet Ganapti ki Jai..</h4></div>");
    response.end("Bye Bye Miss Good Night");
}).listen(4288);

// at this position you need to run the server everytime after changing anything

