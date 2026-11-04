import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import cors from 'cors';

import { dbManager } from './config/db';
import { requestLogger } from './middleware/logger.middleware';
import { errorHandler } from './middleware/error.middleware';
import apiRoutes from './routes';
import { lookupController } from './controllers/lookup.controller';

const app = express();
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

// Core Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(requestLogger);

// Static Web Views
app.use(express.static(PUBLIC_DIR));

// Direct QR endpoint shortcut
app.get('/api/qr', lookupController.generateQr.bind(lookupController));

// Health / Keep-Awake Check (For Render.com, Vercel & cloud monitoring)
app.get('/ping', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Sanjeevani-ID DPI Emergency Engine (TypeScript Enterprise Edition)',
    timestamp: new Date().toISOString(),
    version: '2.0.0',
    database: dbManager.isMongoActive() ? 'MongoDB Atlas' : 'Embedded High-Speed Store',
    freeTierActive: true
  });
});

// Mount Modular API Routes
app.use('/api', apiRoutes);

// Global Error Handler
app.use(errorHandler);

export { app };
export default app;

