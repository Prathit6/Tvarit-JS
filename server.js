const Tvarit = require("./index")
const PORT = 4060;


const server = new Tvarit();



server.route("GET", "/", (req, res) => {
  res.sendFile(".examples/public/index.html");
})



server.listen(PORT, () => {
  console.log(`server started on ${PORT}`);
})
