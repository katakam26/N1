const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'tunnel-log.txt');
const urlFile = path.join(__dirname, 'tunnel-url.txt');

if (fs.existsSync(logFile)) fs.unlinkSync(logFile);
if (fs.existsSync(urlFile)) fs.unlinkSync(urlFile);

console.log('Spawning Local Tunnelmole...');
const tunnel = spawn('node', [path.join(__dirname, 'node_modules', 'tunnelmole', 'dist', 'bin', 'tunnelmole.js'), '5173'], {
  env: process.env
});

tunnel.stdout.on('data', (data) => {
  const output = data.toString();
  fs.appendFileSync(logFile, output);
  
  // Find URL
  const match = output.match(/https?:\/\/[^\s]+/g);
  if (match) {
    fs.writeFileSync(urlFile, match.join('\n'));
    console.log('Found URL(s):\n', match.join('\n'));
  }
});

tunnel.stderr.on('data', (data) => {
  fs.appendFileSync(logFile, '[STDERR] ' + data.toString());
});

tunnel.on('close', (code) => {
  fs.appendFileSync(logFile, `\nProcess exited with code ${code}\n`);
});
