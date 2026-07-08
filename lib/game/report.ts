import "server-only";
import { and, eq } from "drizzle-orm";
import { db, caseRuns, runProgress } from "@/lib/db";
import { CASE_META_BY_SLUG } from "@/content/cases/manifest";

export interface ReportCard {
  found: boolean;
  title: string;
  grade: string;
  status: string;
  score: number | null;
  tapeUsed: number;
  tapeBudget: number;
  airtight: boolean;
  /** how many facts the detective put on the record */
  factsOnRecord: number;
}

export function gradeFor(score: number | null, airtight: boolean, closed: boolean): string {
  if (!closed) return "F";
  if (airtight) return "A+";
  if (score === null) return "C";
  if (score >= 1100) return "A";
  if (score >= 850) return "B";
  if (score >= 550) return "C";
  return "D";
}

export async function getReport(runId: string): Promise<ReportCard> {
  const run = await db.query.caseRuns.findFirst({ where: eq(caseRuns.id, runId) });
  if (!run) {
    return {
      found: false,
      title: "",
      grade: "-",
      status: "unknown",
      score: null,
      tapeUsed: 0,
      tapeBudget: 0,
      airtight: false,
      factsOnRecord: 0,
    };
  }
  const meta = CASE_META_BY_SLUG[run.caseSlug];
  const progress = await db.query.runProgress.findMany({
    where: eq(runProgress.runId, runId),
  });
  const closed = run.status === "closed";

  return {
    found: true,
    title: meta?.title ?? run.caseSlug,
    grade: gradeFor(run.score, Boolean(run.airtight), closed),
    status: run.status,
    score: run.score,
    tapeUsed: run.tapeUsed,
    tapeBudget: run.tapeBudget,
    airtight: Boolean(run.airtight),
    factsOnRecord: progress.filter((p) => p.kind === "confession").length,
  };
}
