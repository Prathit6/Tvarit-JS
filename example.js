const Tvarit = require("./index");


const PORT = 4060;

const server = new Tvarit();


server.route("GET", "/", (req, res) => {
  res.sendFile("examples/public/index.html");
});
server.route("GET", "/styles.css", (req, res) => {
  res.sendFile("examples/public/styles.css");
});
server.route("GET", "/script.js", (req, res) => {
  res.sendFile("examples/public/script.js");
});
server.route("GET", "/login", (req, res) => {
  res.status(401).json({ error: "bed request" });
});


server.listen(PORT, () => {
  console.log(`server started on ${PORT}`);
});
