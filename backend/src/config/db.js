
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// A connection pool lets multiple API requests use the database
// without opening a completely new connection every time.
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Check whether MySQL is reachable before starting the application.
export const connectDB = async () => {
  try {
    const connection = await db.getConnection();

    console.log("MySQL database connected successfully.");

    // Return the connection to the pool so other requests can use it.
    connection.release();
  } catch (error) {
    console.error("Unable to connect to MySQL:", error.message);
    throw error;
  }
};

export default db;
