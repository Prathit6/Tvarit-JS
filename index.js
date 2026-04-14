const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

class Tvarit {

  constructor() {
    this.server = http.createServer();
    /*
     * Stores all routes as:
     * {
     *   "get/": handler,
     *   "post/": handler
     * }
     *
     * Key = method + path
     * Value = route handler function
     */

    this.routes = {}; //in this objctes all routes will store every time we get request we ge the route from this 
    const mimeTypes = {
      ".html": "text/html",
      ".css": "text/css",
      ".js": "application/javascript",
      ".json": "application/json",
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".gif": "image/gif",
      ".svg": "image/svg+xml",
      ".txt": "text/plain"
    };

    function getMimeType(filePath) {
      const ext = path.extname(filePath).toLowerCase();
      return mimeTypes[ext] || "application/octet-stream"; // fallback
    }
    this.server.on("request", (req, res) => {
      //send a file back to the client 
      res.sendFile = async (filePath) => {

        const fileHandle = await fs.open(filePath, "r");
        const fileStream = fileHandle.createReadStream();

        const mime = getMimeType(filePath);
        res.setHeader("Content-Type", mime);

        fileStream.pipe(res);

      }


      /*
       *
       *set the status code of resposnse 
       * */

      res.status = (code) => {
        res.statusCode = code;
        return res;
      }

      /*
       *Send a json data back to the client 
       *(for smalljson data ,less then the highWaterMark value of internl buffer stream)
       *
       * */

      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data))
      }

      /*
       *if the routes object does not have a key of req.method+req.url
       *
       * return 404
       * */

      if (!this.routes[req.method.toLowerCase() + req.url]) {
        return res.status(404).json({
          error: `can't ${req.method} ${req.url}`
        });

      }





      this.routes[req.method.toLowerCase() + req.url](req, res);

    })
  }


  route(method, path, cb) {

    this.routes[method.toLowerCase() + path] = cb;

  }


  listen(port, cb) {
    this.server.listen(port, () => {
      cb()
    })

  };


}

module.exports = Tvarit;
