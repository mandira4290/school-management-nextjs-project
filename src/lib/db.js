import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Mandira@7861', // Replace with your MySQL password
  database: 'schoolDB', // R
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;







