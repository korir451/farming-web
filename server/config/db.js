const mysql = require('mysql2');

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'agrosmart';

// Create a connection without selecting a database first,
// so we can ensure the DB exists.
const adminConn = mysql.createConnection({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD
});

let db = null;
let ready = false;

function init() {
  return new Promise((resolve) => {
    adminConn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``, (err) => {
      if (err) {
        console.error('[DB] Failed creating/ensuring database:', err);
        // Continue; app will error on first query with actual DB connection issue.
        return resolve();
      }

      db = mysql.createConnection({
        host: DB_HOST,
        user: DB_USER,
        password: DB_PASSWORD,
        database: DB_NAME
      });

      db.connect((connectErr) => {
        if (connectErr) {
          console.error('[DB] Connection error:', connectErr);
        } else {
          ready = true;
          console.log('[DB] Connected to', DB_NAME);
        }
        resolve();
      });
    });
  });
}

init();

module.exports = new Proxy(
  {},
  {
    get(_target, prop) {
      if (!ready || !db) {
        throw new Error('[DB] Database connection not ready yet.');
      }
      const value = db[prop];
      if (typeof value === 'function') return value.bind(db);
      return value;
    }
  }
);

