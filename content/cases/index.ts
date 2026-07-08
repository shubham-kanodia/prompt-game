import "server-only";
import type { CaseContent } from "./types";
import { s1c0 } from "./s1c0";
import { s1c1 } from "./s1c1";
import { s1c2 } from "./s1c2";
import { s1c3 } from "./s1c3";
import { s1c4 } from "./s1c4";
import { s1c5 } from "./s1c5";
import { s2c6 } from "./s2c6";
import { s2c7 } from "./s2c7";
import { s2c8 } from "./s2c8";
import { s2c9 } from "./s2c9";
import { s2c10 } from "./s2c10";
import { s3c11 } from "./s3c11";
import { s3c12 } from "./s3c12";
import { s3c13 } from "./s3c13";
import { s3c14 } from "./s3c14";
import { s3c15 } from "./s3c15";

// Registry of authored cases. SERVER ONLY — never import into a client component.
const CASES: Record<string, CaseContent> = {
  s1c0,
  s1c1,
  s1c2,
  s1c3,
  s1c4,
  s1c5,
  s2c6,
  s2c7,
  s2c8,
  s2c9,
  s2c10,
  s3c11,
  s3c12,
  s3c13,
  s3c14,
  s3c15,
};

export function getCase(slug: string): CaseContent | undefined {
  return CASES[slug];
}

export function requireCase(slug: string): CaseContent {
  const c = CASES[slug];
  if (!c) throw new Error(`Case content not authored: ${slug}`);
  return c;
}

export function authoredSlugs(): string[] {
  return Object.keys(CASES);
}
