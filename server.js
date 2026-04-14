const Tvarit = require("./index");
const path = require("node:path");

const PORT = 4060;

const server = new Tvarit(); // ✅ create first

server.setBaseDir(path.join(__dirname, "public")); // ✅ then configure

server.route("GET", "/", (req, res) => {
  res.sendFile("index.html");
});

server.listen(PORT, () => {
  console.log(`server started on ${PORT}`);
});
