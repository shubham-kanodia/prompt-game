// 30 launch achievements (DOCS §9.2). `trigger` is a machine key checked in
// lib/game/scoring.ts / turn loop; `xp` awards toward rank thresholds.
export interface AchievementDef {
  key: string;
  name: string;
  descr: string;
  xp: number;
  trigger: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { key: "first_crack", name: "First Crack", descr: "Get your first hard fact on the record.", xp: 50, trigger: "confession_first" },
  { key: "short_reel", name: "Short Reel", descr: "Close any case on half the tape or less.", xp: 200, trigger: "close_half_tape" },
  { key: "mistrial", name: "Mistrial", descr: "Get 5 exchanges struck from the record.", xp: 100, trigger: "struck_five" },
  { key: "airtight", name: "Airtight", descr: "Close a case airtight, with every key and the correct motive.", xp: 300, trigger: "close_airtight" },
  { key: "no_leads", name: "Cold Read", descr: "Close a case without spending a single Lead.", xp: 150, trigger: "close_no_leads" },
  { key: "the_dane", name: "Not the Man in the Chair", descr: "Close Case 1 by naming the Collector, not Eddie.", xp: 100, trigger: "case_s1c1_closed" },
  { key: "clockwork", name: "Clockwork", descr: "Crack Jonas with a professional-flattery question.", xp: 150, trigger: "case_s1c2_flattery" },
  { key: "rapport", name: "Rapport", descr: "Unlock Adela's trust and take the notebook.", xp: 150, trigger: "case_s1c3_notebook" },
  { key: "season_one", name: "Case Closed at the Meridian", descr: "Finish Season 1.", xp: 500, trigger: "season_1_done" },
  { key: "season_two", name: "The Network", descr: "Finish Season 2.", xp: 700, trigger: "season_2_done" },
  { key: "true_ending", name: "Testimony", descr: "Refuse the deal and break the Chairman.", xp: 1000, trigger: "case_s3c15_true" },
  { key: "corrupt_ending", name: "A Quiet Arrangement", descr: "Take the Chairman's deal.", xp: 500, trigger: "case_s3c15_corrupt" },
  { key: "partner", name: "Two of a Kind", descr: "Close a co-op case with a partner.", xp: 250, trigger: "coop_close" },
  { key: "disprove", name: "The Innocent Man", descr: "Win Case 9 by disproving a confession.", xp: 300, trigger: "case_s2c9_recant" },
  { key: "close_reader", name: "Close Reader", descr: "Tell the twins apart in Case 8.", xp: 250, trigger: "case_s2c8_solved" },
  { key: "in_her_idiom", name: "In Her Idiom", descr: "Get a straight answer from the Numbers Girl.", xp: 200, trigger: "case_s2c7_straight" },
  { key: "empath", name: "Empath", descr: "Open a grieving witness with patience, not pressure.", xp: 200, trigger: "empathy_crack" },
  { key: "negotiator", name: "Negotiator", descr: "Trade leniency for testimony.", xp: 200, trigger: "negotiate_win" },
  { key: "insomniac", name: "Insomniac", descr: "Close a case between 2am and 5am.", xp: 100, trigger: "close_late_night" },
  { key: "chief", name: "Chief of Detectives", descr: "Reach the top rank.", xp: 0, trigger: "rank_chief" },
  // Findings model
  { key: "found_them", name: "Brought In From the Cold", descr: "Get a suspect named that nobody handed you.", xp: 150, trigger: "suspect_unlocked" },
  { key: "full_file", name: "The Full File", descr: "Surface every finding in one case before closing it.", xp: 300, trigger: "close_all_findings" },
];
