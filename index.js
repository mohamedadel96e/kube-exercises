import { randomUUID } from 'node:crypto';

const INTERVAL_MS = 5000;
const randomString = randomUUID();

function logOutput() {
  console.log(`${new Date().toISOString()}: ${randomString}`);
}

logOutput();
const timer = setInterval(logOutput, INTERVAL_MS);

function shutdown() {
  clearInterval(timer);
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
