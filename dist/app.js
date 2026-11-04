"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const cors_1 = __importDefault(require("cors"));
const db_1 = require("./config/db");
const logger_middleware_1 = require("./middleware/logger.middleware");
const error_middleware_1 = require("./middleware/error.middleware");
const routes_1 = __importDefault(require("./routes"));
const lookup_controller_1 = require("./controllers/lookup.controller");
const app = (0, express_1.default)();
exports.app = app;
const PUBLIC_DIR = path_1.default.join(__dirname, '..', 'public');
// Core Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
app.use(logger_middleware_1.requestLogger);
// Static Web Views
app.use(express_1.default.static(PUBLIC_DIR));
// Direct QR endpoint shortcut
app.get('/api/qr', lookup_controller_1.lookupController.generateQr.bind(lookup_controller_1.lookupController));
// Health / Keep-Awake Check (For Render.com, Vercel & cloud monitoring)
app.get('/ping', (req, res) => {
    res.json({
        status: 'ok',
        service: 'Sanjeevani-ID DPI Emergency Engine (TypeScript Enterprise Edition)',
        timestamp: new Date().toISOString(),
        version: '2.0.0',
        database: db_1.dbManager.isMongoActive() ? 'MongoDB Atlas' : 'Embedded High-Speed Store',
        freeTierActive: true
    });
});
// Mount Modular API Routes
app.use('/api', routes_1.default);
// Global Error Handler
app.use(error_middleware_1.errorHandler);
exports.default = app;
