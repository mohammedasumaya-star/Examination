const https = require('https');
const fs = require('fs');

const url = 'https://unpkg.com/aframe-extras@7.0.0/dist/aframe-extras.min.js';
const path = 'c:\\Users\\hp\\OneDrive\\Desktop\\EXAMINATION\\script\\aframe-extras.min.js';

const file = fs.createWriteStream(path);
https.get(url, (response) => {
  response.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Download completed');
    process.exit(0);
  });
}).on('error', (err) => {
  fs.unlink(path, () => {});
  console.error('Error: ' + err.message);
  process.exit(1);
});
