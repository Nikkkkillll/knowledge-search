const fs = require('fs');
const fetch = require('node-fetch');

const tikaExtract = async (filePath) => {
  const url = process.env.TIKA_URL || 'http://localhost:9998/tika';
  const stats = fs.statSync(filePath);
  const stream = fs.createReadStream(filePath);
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/octet-stream',
      'Accept': 'text/plain'
    },
    body: stream
  });
  if (!res.ok) throw new Error('Tika extraction failed: ' + res.statusText);
  const text = await res.text();
  return text;
};

module.exports = { tikaExtract };
