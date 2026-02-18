import mysql from "mysql2/promise";

const pool = mysql.createPool(
  "mysql://root:ULIjHivwujtqKuszjKrWGWYNWqIfWSkB@yamanote.proxy.rlwy.net:40751/railway"
);

export default pool;
