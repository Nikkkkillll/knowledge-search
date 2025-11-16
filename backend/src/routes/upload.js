const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { MeiliSearch } = require("meilisearch");
const { tikaExtract } = require("../lib/tika");

const router = express.Router();

// ---- 1. UPLOAD DIRECTORY ----
const UPLOAD_DIR = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// ---- 2. MULTER CONFIG ----
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const name = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, name);
  }
});
const upload = multer({ storage });

// ---- 3. MEILISEARCH CLIENT ----
const client = new MeiliSearch({
  host: process.env.MEILI_HOST,
  apiKey: process.env.MEILI_KEY
});

const indexName = process.env.MEILI_INDEX || "documents";
const index = client.index(indexName);

// ---- 4. UPLOAD ROUTE ----
router.post("/", upload.single("file"), async (req, res) => {
  try {
    console.log("UPLOAD REQUEST RECEIVED");

    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const file = req.file;
    const { project, department, type } = req.body;

    console.log("Extracting text with Tika...");

    const text = await tikaExtract(file.path);

    console.log("Text extracted. Indexing into MeiliSearch...");

    const doc = {
      id: Date.now().toString(),
      filename: file.originalname,
      storedPath: "/uploads/" + file.filename,
      project: project || "",
      department: department || "",
      type: type || "",
      text: text,
      uploadedAt: new Date().toISOString()
    };

    const result = await index.addDocuments([doc]);

    console.log("Indexed result:", result);

    res.json({ ok: true, id: doc.id });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
