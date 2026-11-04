"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const socket_service_1 = require("./services/socket.service");
const server = http_1.default.createServer(app_1.default);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});
const PORT = process.env.PORT || 3000;
// Socket.io Service Bootstrap
socket_service_1.socketService.initialize(io);
// Server Bootstrap
async function startServer() {
    await db_1.dbManager.connect();
    server.listen(PORT, () => {
        console.log(`\n=============================================================`);
        console.log(`  SANJEEVANI-ID • ENTERPRISE TYPESCRIPT DPI ENGINE           `);
        console.log(`=============================================================`);
        console.log(`  Local URL:        http://localhost:${PORT}`);
        console.log(`  ER Doctor HUD:    http://localhost:${PORT}/er-dashboard.html`);
        console.log(`  Patient Pass:     http://localhost:${PORT}/patient.html`);
        console.log(`  Family Guardian:  http://localhost:${PORT}/family.html`);
        console.log(`  Health / Ping:    http://localhost:${PORT}/ping`);
        console.log(`  Database Layer:   ${db_1.dbManager.isMongoActive() ? 'MongoDB Atlas (Connected)' : 'Embedded Zero-Config Fallback'}`);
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
