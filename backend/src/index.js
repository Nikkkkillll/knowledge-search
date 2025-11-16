require('dotenv').config();
const express = require('express');
const uploadRouter = require('./routes/upload');
const searchRouter = require('./routes/search');
const path = require('path');

const app = express();
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
  console.log("→", req.method, req.url);
  next();
});

// ✅ FIXED: Correct uploads directory (backend/src/uploads)
const uploadDir = path.join(__dirname, 'uploads');
console.log("Serving uploads from:", uploadDir);

// Serve files
app.use('/uploads', express.static(uploadDir));

app.use('/api/upload', uploadRouter);
app.use('/api/search', searchRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log('Backend running on', port));
