require('dotenv').config();
const app = require('./app');
const { testConnection } = require('./config/db');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await testConnection();
    console.log('MySQL database connected successfully.');
  } catch (error) {
    console.warn('Warning: Could not connect to MySQL on startup:', error.message);
  }

  app.listen(PORT, () => {
    console.log(`PawPlan API server running on http://localhost:${PORT}`);
  });
}

startServer();
