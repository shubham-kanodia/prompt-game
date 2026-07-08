import "dotenv/config";

import { db, cases, achievements } from "../lib/db";
import { CASE_MANIFEST } from "../content/cases/manifest";
import { ACHIEVEMENTS } from "../content/achievements";

async function main() {
  console.log("Seeding cases…");
  for (const c of CASE_MANIFEST) {
    await db
      .insert(cases)
      .values({
        slug: c.slug,
        season: c.season,
        number: c.number,
        title: c.title,
        difficulty: c.difficulty,
        isFree: c.isFree,
        isDaily: c.isDaily,
      })
      .onConflictDoUpdate({
        target: cases.slug,
        set: {
          season: c.season,
          number: c.number,
          title: c.title,
          difficulty: c.difficulty,
          isFree: c.isFree,
          isDaily: c.isDaily,
        },
      });
  }
  console.log(`  ${CASE_MANIFEST.length} cases seeded.`);

  console.log("Seeding achievements…");
  for (const a of ACHIEVEMENTS) {
    await db
      .insert(achievements)
      .values({ key: a.key, name: a.name, descr: a.descr, xp: a.xp })
      .onConflictDoUpdate({
        target: achievements.key,
        set: { name: a.name, descr: a.descr, xp: a.xp },
      });
  }
  console.log(`  ${ACHIEVEMENTS.length} achievements seeded.`);

  console.log("Done.");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
