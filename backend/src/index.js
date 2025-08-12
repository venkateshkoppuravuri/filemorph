
import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import * as storage from './storageClient.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// ensure uploads dir exists (storageClient also ensures)
const uploadsDir = path.join(process.cwd(),'backend','src','uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// multer setup: store upload temporarily in memory then save via storageClient
const upload = multer({ storage: multer.memoryStorage() });

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// Upload endpoint - saves file to local uploads directory and creates a jobId
app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file' });
    const originalName = req.file.originalname;
    const key = `${Date.now()}-${originalName}`;
    // save original to local storage
    await storage.putObject(key, req.file.buffer);
    // create jobId (in-memory behavior for mock)
    const jobId = uuidv4();
    // For simplicity, we perform mock conversion immediately (could queue)
    // create converted name
    const ext = path.extname(originalName);
    const base = path.basename(originalName, ext);
    const convertedName = `${Date.now()}-${base}.converted${ext}`;
    await storage.copyObject(key, convertedName);
    // Return job info and download key
    res.json({ ok: true, jobId, key, convertedName, downloadUrl: `/download/${convertedName}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'upload failed' });
  }
});

// Status endpoint - simple placeholder (always returns completed since conversion is immediate)
app.get('/status/:jobId', (req, res) => {
  res.json({ id: req.params.jobId, state: 'completed', progress: 100 });
});

// Download: stream the converted file
app.get('/download/:key', (req, res) => {
  try {
    const key = req.params.key;
    const p = storage.getObjectPath(key);
    res.download(p, key);
  } catch (err) {
    res.status(404).json({ error: 'not found' });
  }
});

// Serve uploads directory for direct access (optional)
app.use('/uploads', express.static(path.join(process.cwd(),'backend','src','uploads')));

app.listen(PORT, () => {
  console.log('Backend listening on port', PORT);
});
