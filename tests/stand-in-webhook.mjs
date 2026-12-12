/** Records inquiries for the tests. Fails on purpose when the company is "Broken Pipe". */
import { createServer } from "node:http";

const received = [];

createServer(async (request, response) => {
  if (request.method === "GET") return response.end(JSON.stringify(received));
  let raw = "";
  for await (const chunk of request) raw += chunk;
  const body = JSON.parse(raw);
  if (body.company === "Broken Pipe") return response.writeHead(500).end();
  received.push({ authorization: request.headers.authorization, body });
  response.end("ok");
}).listen(3103);
