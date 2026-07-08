import type { Config } from "drizzle-kit";
import { config as loadEnv } from "dotenv";

loadEnv();

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? process.env.POSTGRES_URI ?? "",
  },
  // Supabase pooler: keep migrations simple, no interactive prompts
  verbose: true,
  strict: false,
} satisfies Config;
