import "dotenv/config";
import postgres from "postgres";

// Launch migration applied as raw idempotent DDL because drizzle-kit push needs
// an interactive TTY to disambiguate the table drops (rename vs delete). Names
// match Drizzle's conventions (users_username_unique, gen_random_uuid) so a
// later `drizzle-kit push` sees no drift.
const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URI ?? "";
if (!url) throw new Error("DATABASE_URL / POSTGRES_URI is not set");

const sql = postgres(url, { prepare: false, max: 1 });

async function main() {
  // 1. New username column + unique constraint.
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS username text`;
  await sql`DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'users_username_unique') THEN
      ALTER TABLE users ADD CONSTRAINT users_username_unique UNIQUE (username);
    END IF;
  END $$`;

  // 2. Abuse-control + contact tables.
  await sql`CREATE TABLE IF NOT EXISTS daily_usage (
    subject_type text NOT NULL,
    subject text NOT NULL,
    day date NOT NULL,
    attempts integer NOT NULL DEFAULT 0,
    CONSTRAINT daily_usage_subject_type_subject_day_pk PRIMARY KEY (subject_type, subject, day)
  )`;
  await sql`CREATE TABLE IF NOT EXISTS rate_limits (
    key text NOT NULL,
    window_start integer NOT NULL,
    count integer NOT NULL DEFAULT 0,
    CONSTRAINT rate_limits_key_window_start_pk PRIMARY KEY (key, window_start)
  )`;
  await sql`CREATE TABLE IF NOT EXISTS contact_messages (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    email text NOT NULL,
    message text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`;

  // 2b. Promo redemptions (one-time unlock codes). Unique (code, user_id) so a
  //     user can't burn multiple uses of one code.
  await sql`CREATE TABLE IF NOT EXISTS promo_redemptions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code text NOT NULL,
    user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    payment_id text,
    created_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT promo_redemptions_code_user_unique UNIQUE (code, user_id)
  )`;

  // 3. Drop the removed Daily / Duel / Frame tables.
  await sql`DROP TABLE IF EXISTS daily_results CASCADE`;
  await sql`DROP TABLE IF EXISTS frame_attempts CASCADE`;
  await sql`DROP TABLE IF EXISTS custom_suspects CASCADE`;
  await sql`DROP TABLE IF EXISTS duel_progress CASCADE`;
  await sql`DROP TABLE IF EXISTS duel_runs CASCADE`;
  await sql`DROP TABLE IF EXISTS duels CASCADE`;

  console.log("Launch migration applied.");
  await sql.end();
  process.exit(0);
}

main().catch(async (e) => {
  console.error(e);
  await sql.end().catch(() => {});
  process.exit(1);
});
