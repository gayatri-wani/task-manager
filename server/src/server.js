import 'dotenv/config';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import aiRoutes from './routes/ai.js';
import { errorHandler } from './middleware.js';

const { MONGO_URI, JWT_SECRET, CLIENT_URL, PORT = 5000 } = process.env;

if (!MONGO_URI || !JWT_SECRET) {
  console.error('MONGO_URI and JWT_SECRET are required');
  process.exit(1);
}

const clientDist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist');

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json({ limit: '50kb' }));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/ai', aiRoutes);
app.use(express.static(clientDist));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

console.log(`Frontend build found: ${fs.existsSync(path.join(clientDist, 'index.html'))}`);

mongoose
  .connect(MONGO_URI)
  .then(() => app.listen(PORT, '0.0.0.0', () => console.log(`API running on ${PORT}`)))
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });