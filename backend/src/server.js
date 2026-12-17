require("dotenv").config();

const app = require("./app");
const createPool = require("./config/db");

const PORT = process.env.PORT || 5000;

// Create database connection pool
app.locals.pool = createPool();

// Start server
app.listen(PORT, "127.0.0.1", () => {
  console.log(`API running at http://127.0.0.1:${PORT}`);
});
