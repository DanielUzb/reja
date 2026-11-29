console.log("Web serverni boshlash");
const express = require("express");
const app = express(); 
const http = require("http");

// 1: Kirish code
app.use(express.static("public")); // Bu har qanday browersdan kirib kelayotgan zaproslar uchun public folderi ochiqligini anglatadi.
app.use(express.json()); // kirib kelayotgan datani json dan object xolatigaga aylantiradi.
app.use(express.urlencoded({extended: true})); // html dan tradition usulda qabul qilish codi

// 2 Session code

// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");


// 4 Routing code 
app.get("/hello", function (req, res) {
    res.end("<h1 style = background:red>HELLO WORLD by Makhmudov</h1>");
});

app.get("/gift", function (req, res) {
    res.end("<h1 style = background:red>Siz sovg'alar sahifasidasiz</h1>");
});


const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function (){
    console.log(`The server is running successfully on port:${PORT}`);
}
);
