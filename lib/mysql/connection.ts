import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || '163.61.110.181',
    user: process.env.MYSQL_USER || 'landingnemark',
    password: process.env.MYSQL_PASSWORD || 'landingnemark',
    database: process.env.MYSQL_DATABASE || 'landingnemark',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

export default pool;
