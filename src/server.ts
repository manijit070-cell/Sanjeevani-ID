import http from 'http';
import { Server as SocketIOServer } from 'socket.io';

import app from './app';
import { dbManager } from './config/db';
import { socketService } from './services/socket.service';

const server = http.createServer(app);

const io = new SocketIOServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3000;

// Socket.io Service Bootstrap
socketService.initialize(io);

// Server Bootstrap
async function startServer() {
  await dbManager.connect();

  server.listen(PORT, () => {
    console.log(`\n=============================================================`);
    console.log(`  SANJEEVANI-ID • ENTERPRISE TYPESCRIPT DPI ENGINE           `);
    console.log(`=============================================================`);
    console.log(`  Local URL:        http://localhost:${PORT}`);
    console.log(`  ER Doctor HUD:    http://localhost:${PORT}/er-dashboard.html`);
    console.log(`  Patient Pass:     http://localhost:${PORT}/patient.html`);
    console.log(`  Family Guardian:  http://localhost:${PORT}/family.html`);
    console.log(`  Health / Ping:    http://localhost:${PORT}/ping`);
    console.log(`  Database Layer:   ${dbManager.isMongoActive() ? 'MongoDB Atlas (Connected)' : 'Embedded Zero-Config Fallback'}`);
    console.log(`  AI Triage Engine: ${process.env.GEMINI_API_KEY ? 'Gemini 2.5 Flash Free Tier' : 'Clinical Decision Fallback Active'}`);
    console.log(`=============================================================\n`);
  });
}

// Graceful Shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

startServer().catch(err => {
  console.error('Fatal bootstrap error:', err);
  process.exit(1);
});
