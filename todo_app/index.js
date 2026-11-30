import { createServer } from 'node:http';

const rawPort = process.env.PORT?.trim() || '3000';
const port = Number(rawPort);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error(`Invalid PORT value: ${rawPort}`);
  process.exit(1);
}

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Todo app is running\n');
});

server.listen(port, () => {
  console.log(`Server started in port ${port}`);
});

function shutdown() {
  server.close(() => {
    process.exit(0);
  });
  server.closeIdleConnections();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
