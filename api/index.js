// Vercel Serverless Function Entrypoint
let app;
let dbManager;

try {
  const distApp = require('../dist/app');
  app = distApp.default || distApp.app || distApp;
  const distDb = require('../dist/config/db');
  dbManager = distDb.dbManager;
} catch (e) {
  // Fallback if running via tsx or before tsc
  const srcApp = require('../src/app');
  app = srcApp.default || srcApp.app || srcApp;
  const srcDb = require('../src/config/db');
  dbManager = srcDb.dbManager;
}

let isDbInitialized = false;

module.exports = async (req, res) => {
  if (!isDbInitialized && dbManager) {
    try {
      await dbManager.connect();
    } catch (err) {
      console.warn('Vercel DB initialization note:', err.message);
    }
    isDbInitialized = true;
  }

  return app(req, res);
};

