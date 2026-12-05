import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

let database: ReturnType<typeof drizzle> | undefined;

export function getPool() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }

  if (!globalForDb.__arenaNextJsPostgresqlPool) {
    globalForDb.__arenaNextJsPostgresqlPool = new Pool({
      connectionString: databaseUrl,
    });
  }

  return globalForDb.__arenaNextJsPostgresqlPool;
}

export function getDb() {
  database ??= drizzle(getPool());
  return database;
}

export const pool = new Proxy({} as Pool, {
  get(_target, property) {
    const value = Reflect.get(getPool(), property, getPool());
    return typeof value === "function" ? value.bind(getPool()) : value;
  },
});

export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, property) {
    const value = Reflect.get(getDb(), property, getDb());
    return typeof value === "function" ? value.bind(getDb()) : value;
  },
});
