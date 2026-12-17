const mysql = require('mysql2/promise');
const { db } = require('./env');

const pool = mysql.createPool({
  host: db.host,
  port: db.port,
  user: db.user,
  password: db.password,
  database: db.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: 'Z',
  dateStrings: false,
});

const testConnection = async () => {
  const conn = await pool.getConnection();
  try {
    await conn.ping();
    console.log('MySQL connected');
  } finally {
    conn.release();
  }
};

module.exports = pool;
module.exports.testConnection = testConnection;