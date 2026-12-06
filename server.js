console.log("Web serverni boshlash");
const express = require("express");
const app = express();
const http = require("http");
const fs = require("fs");

let user = {};
try {
  const data = fs.readFileSync("database/user.json", "utf8");
  user = JSON.parse(data);
} catch (err) {
  console.log("ERROR reading user.json:", err);
}

// 1: Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2 Session code

// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routing code
// app.get("/author", (req, res) => {
//   res.render("author", { user });
// });

app.get("/", (req, res) => {
  res.render("reja");
});

const server = http.createServer(app);
const PORT = 3000;
server.listen(PORT, function () {
  console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`
  );
});