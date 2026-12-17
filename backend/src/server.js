const { port } = require('./config/env');
const { testConnection } = require('./config/db');
const app = require('./app');

const start = async () => {
  try {
    await testConnection();
    app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

start();