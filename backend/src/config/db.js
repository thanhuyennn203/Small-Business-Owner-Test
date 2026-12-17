const mysql = require("mysql2/promise");

function createPool() {
  return mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 5,
    allowPublicKeyRetrieval:
      process.env.DB_HOST === "127.0.0.1" &&
      process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === "true",
  });
}

module.exports = createPool;
