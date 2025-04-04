const { createServer } = require("node:http");

const hostname = "127.0.0.1";
const port = 3001;

const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");

  if (process.env.NAME == "stubbed") {
    res.end("Stubbed: Hello my baby, hello my Honey, hello my ragtime gal!");
  } else {
    fetch(process.env.BACKEND_HOST, {
      method: "GET",
    })
      .then((response) => {
        return response.json();
      })
      .then((response) => {
        res.end("Server: " + response.song);
      });
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
