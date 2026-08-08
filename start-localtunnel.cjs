const localtunnel = require('localtunnel');
const fs = require('fs');
const path = require('path');

const urlFile = path.join(__dirname, 'localtunnel-url.txt');
const logFile = path.join(__dirname, 'localtunnel-log.txt');

if (fs.existsSync(logFile)) fs.unlinkSync(logFile);
if (fs.existsSync(urlFile)) fs.unlinkSync(urlFile);

(async () => {
  try {
    console.log('Starting localtunnel client...');
    const tunnel = await localtunnel({ 
      port: 5173, 
      subdomain: 'nagamani-portfolio' 
    });

    console.log('Tunnel URL:', tunnel.url);
    fs.writeFileSync(urlFile, tunnel.url);
    fs.appendFileSync(logFile, `Tunnel started: ${tunnel.url}\n`);

    tunnel.on('close', () => {
      console.log('Tunnel closed');
      fs.appendFileSync(logFile, 'Tunnel closed\n');
    });
  } catch (err) {
    console.error('Error starting localtunnel:', err.message);
    fs.appendFileSync(logFile, `Error: ${err.message}\n`);
  }
})();
