const fetch = require("node-fetch");
const fs = require("fs");

async function tikaExtract(filePath) {
  const TIKA_URL = process.env.TIKA_URL || "http://tika:9998";

  const fileBuffer = fs.readFileSync(filePath);

  const res = await fetch(`${TIKA_URL}/tika`, {
    method: "PUT",
    headers: {
      "Accept": "text/plain"
    },
    body: fileBuffer
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(`Tika extraction failed: ${msg}`);
  }

  return await res.text();
}

module.exports = { tikaExtract };
