import "server-only";
import mysql from "mysql2/promise";

const globalForDb = globalThis as typeof globalThis & {
  nolfDbPool?: mysql.Pool;
};

function getPool(): mysql.Pool {
  if (globalForDb.nolfDbPool) {
    return globalForDb.nolfDbPool;
  }

  const requiredEnv = [
    "DB_HOST",
    "DB_NAME",
    "DB_USER",
    "DB_PASSWORD",
  ] as const;

  const missing = requiredEnv.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required database environment variables: ${missing.join(", ")}`
    );
  }

  globalForDb.nolfDbPool = mysql.createPool({
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT || 3306),
    database: process.env.DB_NAME!,
    user: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    charset: "utf8mb4",
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
  });

  return globalForDb.nolfDbPool;
}

export const db = new Proxy({} as mysql.Pool, {
  get(_target, property) {
    const pool = getPool();
    const value = Reflect.get(pool, property, pool);

    return typeof value === "function"
      ? value.bind(pool)
      : value;
  },
});
