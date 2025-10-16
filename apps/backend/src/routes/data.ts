import { Router } from 'express';
import multer from 'multer';
import { parse } from 'csv-parse/sync';
import axios from 'axios';

export const dataRouter = Router();
const upload = multer({ storage: multer.memoryStorage() });

// CSV upload for transactions
// expects headers: date,description,amount,category,type

dataRouter.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const csv = req.file.buffer.toString('utf8');
  const records = parse(csv, { columns: true, skip_empty_lines: true });
  // TODO: persist via Prisma
  res.json({ count: records.length });
});

// Call ML service for analysis
 dataRouter.post('/analyze', async (req, res) => {
  try {
    const { transactions } = req.body;
    const url = process.env.ML_SERVICE_URL || 'http://localhost:8000';
    const { data } = await axios.post(`${url}/analyze`, { transactions });
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'Analysis failed' });
  }
});
