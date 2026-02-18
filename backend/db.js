import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Adi0797",
  database: "bonkers",
  waitForConnections: true,
  connectionLimit: 10
});

export default pool;
