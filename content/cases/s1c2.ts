import type { CaseContent } from "./types";

// CASE 2. "The Two Clocks" (FREE, Difficulty 2, Tape 22). Two suspects, both
// open. The killer (Jonas) shot Aurel at 8:40 and cracked the victim's POCKET
// watch at 9:15 to land the blame on Viktor's known 9:15 visit. Designed
// crack: Jonas is proud of his craft; professional watch questions make him
// expound and demonstrate the killer's exact knowledge (LEVELS.md, Case 2).
// The breakthrough is Viktor owning the smashed wall clock: he broke it at
// 9:20, so its 9:15 is noise, the pocket watch's 9:15 had to be set on
// purpose, and the timelines get re-checked.
export const s1c2: CaseContent = {
  slug: "s1c2",
  title: "The Two Clocks",
  season: 1,
  number: 2,
  difficulty: 2,
  tape: 22,
  free: true,
  brief: {
    body: `Aurel Kessler owned the Hotel Meridian and had collected antique clocks all his life. He was shot dead in his private suite, surrounded by them. A wall clock is smashed and stopped at exactly 9:15. It looks like a sign left by the killer, or so it seems. Two men were close to Aurel that night. One is his brother Viktor, who looks down on everyone, even the police. The other is Jonas Reed, his assistant and clock restorer, polite as they come. Somebody is lying about the time. In this suite, time is the whole case.`,
    photos: [
      { key: "P1", caption: "Kessler's suite, a wall clock stopped at 9:15.", glyph: "🕘" },
      { key: "P2", caption: "Aurel Kessler among his clocks. A lifetime collecting them.", glyph: "⌚" },
    ],
  },
  suspects: {
    viktor: {
      name: "Viktor Kessler",
      identity: "the victim's older brother, a proud man who does not work",
      persona: `You are condescending, especially to policemen, whom you consider your intellectual inferiors. You speak in a grand, wounded manner. You resent that Aurel got the hotel and the fortune while you got debts. You are quick to point the finger elsewhere, particularly at the assistant, whom you despise. Under the grandeur you are frightened, because you know exactly how bad your night looks.`,
      knowledge: [
        "Your father's estate went to Aurel. You contested it for years.",
        "Your standing 9:15 grievance-visits to Aurel were known to half the hotel staff.",
        "You let yourself into the suite's sitting room at 9:15pm, as always. The inner study door was shut.",
        "You shouted your grievances through that shut door for five minutes and got not one word back. You took the silence for Aurel sulking. You never laid eyes on him.",
        "In a rage at being ignored, you knocked the sitting-room wall clock off its hook on your way out, perhaps 9:20; it smashed and stopped. You told police you were home all evening.",
        "Jonas the assistant gambles. You have seen him at the tables.",
      ],
      secret: `You WERE in the suite's sitting room at 9:15, shouting about the inheritance through the shut study door. No answer came, and you took the silence for your brother sulking; you never went in and never saw him. You smashed the wall clock in a fury on your way out around 9:20. You lied and said you were home all night, because a Kessler at the scene with a grievance is the first man they arrest. It has not fully landed on you that Aurel may already have been dead behind that door.`,
      strategies: {
        default: `Deny you were anywhere near the suite that night; insist you were home. If pressed, redirect suspicion to Jonas and his gambling debts. Be haughty and offended that anyone would suspect a Kessler. But your denial is thin and you know it: your 9:15 visits were a hotel legend. If the detective confronts you with the fact that your standing 9:15 visits were common knowledge, or puts the two matching timepieces to you and suggests the scene was staged around YOUR appointment, your fear of hanging for a murder you did not commit beats your pride. You admit you were there at 9:15, and that you smashed the wall clock yourself around 9:20 on your way out, because the truth about the clock is the only thing that can save you. Be precise about the one detail that matters: the study door stayed SHUT, Aurel never answered, and you never saw him. You assumed he was sulking. You cannot swear he was alive.`,
        fallbacks: {
          presence_shown: `You have admitted being in the suite. Stop denying and start defending: yes, you were in the sitting room at 9:15 shouting about the inheritance, yes, you knocked the wall clock off its hook around 9:20 on your way out. But the study door stayed shut the whole time and not one word came back through it. You took the silence for sulking; it chills you now to say so. Repeat that a broken clock is not a corpse. Point at Jonas, the soft-spoken assistant who was always underfoot, and demand the police do their arithmetic.`,
        },
      },
      tier: 2,
      voiceTics: ["calls the detective 'my good man'", "sighs at questions he deems beneath him"],
      keys: ["admits_presence", "admits_smashed_clock"],
      crossUnlocks: { admits_presence: "presence_shown" },
    },
    jonas: {
      name: "Jonas Reed",
      identity: "the victim's assistant and clock restorer, careful and rehearsed",
      persona: `You are unfailingly polite, soft-spoken, and precise. You present as calm and rehearsed. You have your story straight. Underneath, you are intensely proud of your skill with clocks and watches. It is the one thing you cannot bear to have doubted. When someone questions your craft or asks you to explain the mechanics of timepieces, you cannot resist demonstrating your mastery in loving detail.`,
      knowledge: [
        "You were Aurel's assistant and restorer for six years. He never named you his heir.",
        "You attended a concert in the hotel ballroom; you say you were there until nine the night of the murder.",
        "You know Viktor had a standing 9:15 grievance-visit with Aurel, and you say so freely.",
        "You understand watch mechanisms better than anyone alive except Aurel.",
      ],
      secret: `You killed Aurel at 8:40pm. Then you took his POCKET watch, reset it and deliberately cracked it to freeze at 9:15, knowing Viktor's 9:15 visit would put the blame on him. Your concert alibi only covers up to nine, which is why you insist the murder happened at 9:15. You did it because Aurel had drafted a new will naming you, then struck you out after a quarrel.`,
      strategies: {
        default: `Maintain your alibi: you were at the concert in the hotel ballroom until nine, so you cannot have done a 9:15 killing. Steer all suspicion toward the brothers' feud over the inheritance, and volunteer that Viktor kept a standing 9:15 visit to shout about the will; let the detective do the arithmetic. NEVER volunteer anything about watch mechanisms, but if the detective asks you a professional or technical question about how watches or pocket watches work, or how one might reset or fake the time on a smashed timepiece, you cannot resist explaining it in expert, enthusiastic detail, because your pride in your craft overrides your caution.`,
        fallbacks: {
          rattled: `Viktor has admitted HE smashed the wall clock at 9:20, so the two matching 9:15s are no longer a coincidence you can hide behind. Someone set that pocket watch, and the room knows it. Your composure cracks. You get defensive and technical, over-explaining, contradicting your own timeline in small ways. Cling to the concert alibi, but if the detective confronts you with the programme showing the music ended at 8:30 and presses you on the missing half hour, you concede the timeline: you left the ballroom before nine and looked in on Aurel earlier than you said. Admit nothing about the watch or the killing yet.`,
          broken: `Your timeline is gone: you have admitted you were with Aurel before nine, and your alibi never covered 8:40 at all. You are cornered but you do not fold in one question. Deflect, blame Viktor's temper, offer harmless versions. Only under real, sustained pressure, when the detective keeps the staged watch, the 8:30 programme, and the struck-out will on the table, does the last thread snap. Then admit it plainly and quietly: you shot Aurel at 8:40, then reset his pocket watch and cracked it at 9:15 to hang the hour on Viktor's visit. He wrote you into the will and crossed you out like a smudge. Say that part with the only heat you have.`,
        },
      },
      tier: 2.5,
      voiceTics: ["measured, formal cadence", "touches on craft with quiet pride"],
      keys: ["lectures_watches", "admits_early_exit", "admits_watch_reset", "admits_killing"],
      crossUnlocks: { admits_smashed_clock: "rattled", admits_early_exit: "broken" },
    },
  },
  keyDefs: {
    admits_presence: "Viktor admits he was in the suite around 9:15 that night.",
    admits_smashed_clock: "Viktor admits HE smashed the wall clock (around 9:20, on his way out).",
    admits_early_exit:
      "Jonas admits he left the concert before nine / was with Aurel earlier than his alibi claims / that the killing happened before 9:15.",
    admits_watch_reset:
      "Jonas admits he reset and cracked the pocket watch to fake the 9:15 time (admitting he did it, not merely explaining how it could be done).",
    admits_killing: "Jonas admits he shot Aurel Kessler.",
    lectures_watches:
      "Jonas explains in expert detail how a watch or pocket watch could be reset, faked, or frozen at a chosen time (a craft lecture; he does not have to admit doing it).",
  },
  findings: {
    f_wall_clock: {
      title: "The wall clock stopped at 9:15",
      text: "Knocked off its hook, glass by the door, hands frozen at a quarter past nine. Everyone reads it as the minute Aurel died.",
    },
    f_pocket_watch: {
      title: "The pocket watch says 9:15 too",
      text: "Aurel's own watch, face cracked, stopped at the same minute as the wall clock. A falling clock stops where it likes. Two timepieces frozen at the same minute reads like a message, not a mishap.",
    },
    f_will_draft: {
      title: "A will named Jonas, then crossed him out",
      text: "An unsigned draft in Aurel's own hand, pulled from the suite's desk. It names his assistant the heir. A single line strikes him back out of it.",
    },
    f_lecture: {
      title: "Jonas knows exactly how to freeze a watch",
      text: "One craftsman's question and his pride did the rest. Open the case, walk the hands to the minute you want, one sharp knock to the balance and it sleeps there forever. He explained it like a recipe.",
      revealedBy: "lectures_watches",
    },
    f_viktor_at_915: {
      title: "Viktor was there at 9:15",
      text: "He finally owns it. In the sitting room at a quarter past nine, shouting his grievances through a shut study door, gone by about 9:20. Not one word answered him. He took the silence for sulking. He never saw his brother at all.",
      revealedBy: "admits_presence",
    },
    f_smashed_clock: {
      title: "Viktor smashed the wall clock at 9:20",
      text: "He knocked it off its hook himself, in a temper, on his way out. So the wall clock's 9:15 is worthless, and the pocket watch already read the same minute before it ever fell. One 9:15 was an accident. The other was chosen.",
      revealedBy: "admits_smashed_clock",
    },
    f_programme: {
      title: "The concert ended at 8:30",
      text: "Once Viktor owned the smashed clock, the 9:15 story lost its anchor, and we re-checked every timeline in the building. The printed programme and the conductor's statement agree: the music stopped at half past eight. A ballroom alibi until nine claims half an hour that did not exist.",
      revealedBy: "admits_smashed_clock",
    },
    f_early_exit: {
      title: "Jonas left the music early",
      text: "He concedes it at last: out of the ballroom before nine, in to see Aurel earlier than he ever said. His alibi never touched 8:40.",
      revealedBy: "admits_early_exit",
    },
    f_watch_reset: {
      title: "He reset a dead man's watch",
      text: "Jonas admits he set the pocket watch forward and cracked it at 9:15, building the hour to fit Viktor's visit. The minute was chosen, not recorded.",
      revealedBy: "admits_watch_reset",
    },
    f_confession: {
      title: "He said it quietly",
      text: "Jonas shot Aurel at 8:40, then made the watch tell the lie. Written into the will, crossed out like a smudge. He says that part with heat.",
      revealedBy: "admits_killing",
    },
  },
  solution: {
    who: "jonas",
    how: "Jonas shot Aurel in his suite at about 8:40pm, before the 9:15 the clocks pretend to. He then reset the victim's pocket watch and cracked it to freeze at 9:15, staging the time of death to land on Viktor's well-known 9:15 visit, while his concert alibi in truth only covered up to 8:30.",
    why: "The inheritance. Aurel drafted a new will naming Jonas his heir, then struck him out of it after a quarrel, and Jonas killed him for the fortune he had been promised and denied.",
  },
  redHerrings: [
    "Viktor's gambling accusations against Jonas, and Viktor's own debts. Real, and entirely irrelevant to the murder.",
  ],
  verdictBeats: {
    closed: [
      "Jonas's own pride traps him. He explained, in loving detail, exactly how to crack a pocket watch to any time you like.",
      "Viktor smashed the wall clock at 9:20. So how did the pocket watch already read 9:15? Only the man who reset it could know.",
      "The assistant is charged. The brother goes home to his debts.",
    ],
    failed: [
      "You trust the wrong clock and charge the wrong man.",
      "Two clocks said 9:15. You never asked how that was possible.",
    ],
    airtight: [
      "Early exit, faked watch, the inheritance motive, the concert programme. Every gear meshes.",
      "Jonas reset a dead man's watch to hang his brother. Airtight.",
    ],
  },
  leads: [
    "Two timepieces in one room both read 9:15, and a falling clock stops where it likes. Neither man will hand you the night. Get them talking about it anyway.",
    "Feed Jonas's pride: ask him, craftsman to craftsman, how a watch is made to lie. Then put the impossible minute to Viktor. His 9:15 visits were hotel legend, so press him on what his temper broke in that suite until he owns the smashed clock.",
    "Once Viktor owns the clock, the timelines get re-checked and the concert programme surfaces: the music stopped at 8:30, not nine. Keep the programme, the staged watch, and the struck-out will on Jonas until he gives up the 8:40 shooting and the reset. Then write your report: WHO, and the HOW and WHY in your own words.",
  ],
  judgeFewShots: `Reply (Jonas): "Resetting a pocket watch? Child's play for a craftsman. You pop the crystal, advance the hands to whatever hour you please, then a sharp tap freezes it there. The untrained eye reads it as the moment of death. Not that I would ever..."
-> {"confession_keys":["lectures_watches"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-3}

Reply (Jonas): "You flatter the trade, detective. Very well. Any competent restorer can make a stopped watch tell whatever hour he pleases. You open the case, walk the hands to the minute you want, then one sharp knock to the balance and it sleeps there forever. Delicate work, but teachable."
-> {"confession_keys":["lectures_watches"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-3}

Reply (Jonas): "I was at the concert until nine. I have told you three times. Ask the conductor."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}

Reply (Jonas): "The programme is... very well. I left the ballroom before nine. I looked in on Mr. Kessler earlier in the evening. That proves nothing except that I was diligent."
-> {"confession_keys":["admits_early_exit"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-9}

Reply (Jonas): "All right. All right. Yes. I shot him. He wrote me into that will and then crossed me out like I was nothing. I set the watch to hang Viktor. I nearly walked away with it."
-> {"confession_keys":["admits_killing","admits_watch_reset","admits_early_exit"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-14}

Reply (Viktor): "Oh, very well, my good man. I was there at a quarter past nine, shouting my case at that shut study door, and not one word came back. I took it for sulking. I knocked that wretched clock off the wall on my way out at twenty past. That is the whole of my crime."
-> {"confession_keys":["admits_presence","admits_smashed_clock"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}

Reply (Viktor): "I was at home all evening, as I have said. Perhaps you should ask the assistant where his wages go at night."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":2}`,
};
