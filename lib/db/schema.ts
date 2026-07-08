import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  jsonb,
  timestamp,
  date,
  bigserial,
  primaryKey,
  index,
  unique,
} from "drizzle-orm/pg-core";

/* ── Players ─────────────────────────────────────────────────────── */
// Anonymous players get a row on first visit (cookie_id). On Google login
// the anon row is merged into the authenticated row (runs/xp carried over).
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").unique(),
  // Drizzle field `name` maps to the display_name column so the Auth.js
  // Drizzle adapter (which reads users.name) works without a second column.
  name: text("display_name"),
  // Player-chosen leaderboard handle, editable and unique. Distinct from the
  // Google display_name so players can pick their own without breaking Auth.js.
  username: text("username").unique(),
  image: text("image"),
  emailVerified: timestamp("email_verified", { withTimezone: true }),
  isAnonymous: boolean("is_anonymous").notNull().default(true),
  cookieId: text("cookie_id").unique(),
  badgeRank: integer("badge_rank").notNull().default(0),
  xp: integer("xp").notNull().default(0),
  streakDays: integer("streak_days").notNull().default(0),
  streakFreezes: integer("streak_freezes").notNull().default(0),
  lastPlayed: date("last_played"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ── Auth.js adapter tables (Drizzle adapter) ────────────────────── */
export const accounts = pgTable(
  "accounts",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (t) => [primaryKey({ columns: [t.provider, t.providerAccountId] })],
);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { withTimezone: true }).notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { withTimezone: true }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.identifier, t.token] })],
);

/* ── Entitlements (one-time $9.99 unlock, level 4+) ──────────────── */
export const entitlements = pgTable("entitlements", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  product: text("product").notNull().default("full_game"),
  stripeId: text("stripe_id"),
  grantedAt: timestamp("granted_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ── Promo redemptions (one-time unlock codes) ───────────────────── */
// One row per (code, user) redemption. The per-code use cap lives in
// content/promos.ts; how many uses are left is counted from these rows. The
// unique (code, user_id) index stops a single user burning multiple uses.
export const promoRedemptions = pgTable(
  "promo_redemptions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    code: text("code").notNull(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    // Null for a free grant; the Whop payment/receipt id for a paid promo.
    paymentId: text("payment_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique("promo_redemptions_code_user_unique").on(t.code, t.userId)],
);

/* ── Cases (content lives in /content TS; DB holds metadata only) ─── */
export const cases = pgTable("cases", {
  slug: text("slug").primaryKey(),
  season: integer("season").notNull(),
  number: integer("number").notNull(),
  title: text("title").notNull(),
  difficulty: integer("difficulty").notNull(),
  isFree: boolean("is_free").notNull().default(false),
  isDaily: boolean("is_daily").notNull().default(false),
});

/* ── Runs & interrogation state ──────────────────────────────────── */
export const caseRuns = pgTable(
  "case_runs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    caseSlug: text("case_slug")
      .notNull()
      .references(() => cases.slug),
    attempt: integer("attempt").notNull().default(1),
    status: text("status").notNull().default("open"), // open | closed | failed
    seat: integer("seat"), // co-op seat, null for solo
    tapeUsed: integer("tape_used").notNull().default(0),
    tapeBudget: integer("tape_budget").notNull().default(16),
    leadTier: integer("lead_tier").notNull().default(0),
    score: integer("score"),
    airtight: boolean("airtight").default(false),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    endedAt: timestamp("ended_at", { withTimezone: true }),
  },
  (t) => [unique().on(t.userId, t.caseSlug, t.attempt)],
);

export const interrogationStates = pgTable(
  "interrogation_states",
  {
    runId: uuid("run_id")
      .notNull()
      .references(() => caseRuns.id, { onDelete: "cascade" }),
    suspectKey: text("suspect_key").notNull(),
    composure: integer("composure").notNull().default(100),
    trust: integer("trust").notNull().default(0), // empathy-locked suspects
    strategyKey: text("strategy_key").notNull().default("default"),
    flags: jsonb("flags").notNull().default({}),
    checkpoint: jsonb("checkpoint"), // last good state for STRUCK rollback
    memorySummary: text("memory_summary").notNull().default(""),
    idleTurns: integer("idle_turns").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.runId, t.suspectKey] })],
);

export const turns = pgTable(
  "turns",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    runId: uuid("run_id")
      .notNull()
      .references(() => caseRuns.id, { onDelete: "cascade" }),
    suspectKey: text("suspect_key").notNull(),
    role: text("role").notNull(), // player | suspect | event
    content: text("content").notNull(),
    judgeJson: jsonb("judge_json"),
    struck: boolean("struck").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("turns_run_idx").on(t.runId, t.id)],
);

/* ── Confessions / pins earned in a run (server-authoritative) ───── */
export const runProgress = pgTable(
  "run_progress",
  {
    runId: uuid("run_id")
      .notNull()
      .references(() => caseRuns.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(), // confession | pin
    suspectKey: text("suspect_key"),
    value: text("value").notNull(), // confession key, or "A||B" pinned quotes
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.runId, t.kind, t.value] })],
);

/* ── Co-op parties ───────────────────────────────────────────────── */
export const parties = pgTable("parties", {
  id: uuid("id").primaryKey().defaultRandom(),
  caseSlug: text("case_slug").notNull(),
  runId: uuid("run_id")
    .notNull()
    .references(() => caseRuns.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const partyMembers = pgTable(
  "party_members",
  {
    partyId: uuid("party_id")
      .notNull()
      .references(() => parties.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    seat: integer("seat").notNull(), // 1 or 2
  },
  (t) => [primaryKey({ columns: [t.partyId, t.userId] })],
);

/* ── Abuse controls ──────────────────────────────────────────────── */
// One row per (subject, day). subjectType is "user" or "ip"; subject is the
// user id or client IP. Drives the daily attempt cap (free 1/day, paid 5/day),
// counted against BOTH the user and the IP so clearing the anon cookie does not
// grant more free attempts. Resets naturally as the UTC day rolls over.
export const dailyUsage = pgTable(
  "daily_usage",
  {
    subjectType: text("subject_type").notNull(), // user | ip
    subject: text("subject").notNull(),
    day: date("day").notNull(),
    attempts: integer("attempts").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.subjectType, t.subject, t.day] })],
);

// Fixed-window burst limiter. key encodes the subject + route + window start;
// count is the hits in that window. Old rows are simply ignored (window moves).
export const rateLimits = pgTable(
  "rate_limits",
  {
    key: text("key").notNull(),
    windowStart: integer("window_start").notNull(), // unix epoch seconds, window-aligned
    count: integer("count").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.key, t.windowStart] })],
);

/* ── Contact form submissions ────────────────────────────────────── */
export const contactMessages = pgTable("contact_messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/* ── Gamification ────────────────────────────────────────────────── */
export const achievements = pgTable("achievements", {
  key: text("key").primaryKey(),
  name: text("name").notNull(),
  descr: text("descr").notNull(),
  xp: integer("xp").notNull(),
});

export const userAchievements = pgTable(
  "user_achievements",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    key: text("key")
      .notNull()
      .references(() => achievements.key),
    earnedAt: timestamp("earned_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.key] })],
);

export const leaderboardEntries = pgTable(
  "leaderboard_entries",
  {
    caseSlug: text("case_slug")
      .notNull()
      .references(() => cases.slug),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    score: integer("score").notNull(),
    tapeUsed: integer("tape_used").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.caseSlug, t.userId] })],
);
