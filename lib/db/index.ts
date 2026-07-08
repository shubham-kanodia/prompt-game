import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ?? process.env.POSTGRES_URI ?? "";

if (!connectionString) {
  throw new Error("DATABASE_URL / POSTGRES_URI is not set");
}

// Supabase session pooler: disable prepared statements (pgbouncer) and cap
// the pool so serverless invocations stay within pooler limits.
const globalForDb = globalThis as unknown as {
  _pg?: ReturnType<typeof postgres>;
};

const client =
  globalForDb._pg ??
  postgres(connectionString, {
    prepare: false,
    max: 5,
    idle_timeout: 20,
  });

if (process.env.NODE_ENV !== "production") globalForDb._pg = client;

export const db = drizzle(client, { schema });
export { schema };
export * from "./schema";
