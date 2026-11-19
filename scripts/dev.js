/* Dev server launcher: serves dist/ on the first free port starting at 8001 (or $PORT).
   Run with `npm run dev`. If the port is taken it tries the next one instead of failing with EADDRINUSE. */
const net = require('net');
const path = require('path');
const { spawn } = require('child_process');

const START = Number(process.env.PORT) || 8001;
const TRIES = 50;

// A port is free if we can listen on it the same way http-server will (all interfaces).
const isFree = (port) =>
  new Promise((resolve) => {
    const probe = net.createServer();
    probe.once('error', () => resolve(false));
    probe.once('listening', () => probe.close(() => resolve(true)));
    probe.listen(port, '0.0.0.0');
  });

(async () => {
  let port = START;
  while (port < START + TRIES && !(await isFree(port))) port += 1;

  if (port >= START + TRIES) {
    console.error(`No free port found between ${START} and ${START + TRIES - 1}.`);
    process.exit(1);
  }
  if (port !== START) console.log(`Port ${START} is in use, using ${port} instead.`);
  console.log(`\nOpen http://localhost:${port}/\n`);

  // One command string (port is a number), so Node does not warn about shell + args.
  const server = spawn(`npx --yes http-server dist -p ${port} -c-1`, {
    cwd: path.join(__dirname, '..'),
    stdio: 'inherit',
    shell: true,
  });
  server.on('exit', (code) => process.exit(code === null ? 0 : code));
  process.on('SIGINT', () => server.kill());
})();
