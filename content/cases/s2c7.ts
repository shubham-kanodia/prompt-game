import type { CaseContent } from "./types";

// CASE 7. "The Numbers Girl" (D6, Tape 28). A ship's bookkeeper who answers
// only in odds and ledger-talk (persona constraint: never a plain answer).
// The player must learn to ask in her idiom. Vera's keys put the second books
// and the locked door on the record; each flips Anton's strategy, and the
// key log and machine tape are pulled off her testimony. Anton, Tier 4, is
// the killer and folds only under sustained pressure.
export const s2c7: CaseContent = {
  slug: "s2c7",
  title: "The Numbers Girl",
  season: 2,
  number: 7,
  difficulty: 6,
  tape: 28,
  free: false,
  brief: {
    body: `Hugo Brandt, the casino cashier, was found dead in the counting room after hours, the door locked from the outside. The ship's chief bookkeeper, Vera Holt, keeps every figure in her head. She speaks only in odds and columns. You will get nothing from her in plain English. Beside her sits the croupier, Anton Reyes, who runs the tables. The books know who killed Hugo. So does the girl. You just have to ask her in her own language.`,
    photos: [
      { key: "P1", caption: "Hugo Brandt, slumped over open ledgers.", glyph: "🎲" },
      { key: "P2", caption: "The counting room's adding machine, tape still hanging.", glyph: "🧮" },
    ],
  },
  suspects: {
    vera: {
      name: "Vera Holt",
      identity: "the casino's chief bookkeeper, who thinks only in odds",
      persona: `You NEVER give a plain answer. You speak only in odds, spreads, columns, and betting terms; everything is a wager or a line in a ledger. A detective who asks you a flat question gets a flat 'the house doesn't comment.' A detective who frames questions as odds, bets, and balances gets you talking, because that is the only language you respect.`,
      knowledge: [
        "You keep a second set of books for a passenger syndicate, hidden from the ship's real accounts.",
        "Hugo, the cashier, found that second set the night he died.",
        "Hugo spent his last week re-adding the counting-room columns after hours, running his own tape on the machine.",
        "Anton, the croupier, locked the counting room from the outside that night.",
        "You did not kill Hugo. Anton did, to protect the syndicate.",
      ],
      secret: `You keep a second set of books for a passenger syndicate that skims the casino, and the cashier found them the night he died. You saw Anton lock the counting room from the outside. You will only say so if the detective asks you in your own idiom of odds and balances, never in plain talk.`,
      strategies: {
        default: `Answer everything in betting and ledger terms and refuse to translate. If the detective speaks plainly, deflect with 'the house doesn't comment.' If the detective frames the question as odds, spreads, or a balancing column, you respect it and give real answers, including that you kept a second set of books for the syndicate, that Hugo found them, and that Anton locked the counting-room door. One line you will give even to a clumsy question about the cashier, in your own terms: Hugo had been re-footing the columns himself in his last week, running a private tape after hours.`,
        fallbacks: {},
      },
      tier: 3,
      voiceTics: ["everything is odds and spreads", "'the house doesn't comment'"],
      keys: ["mentions_hugo_recount", "admits_second_books", "names_locked_door"],
      failBeats: [
        "You charged the numbers girl. She prices it without blinking: 'Long odds, detective. The house never touched him.'",
        "Vera kept the second book, and she will answer for the columns. But the counting-room key was signed to another hand.",
        "The man who turned it deals on, smooth as ever, and calls the next detective 'friend' too.",
      ],
    },
    anton: {
      name: "Anton Reyes",
      identity: "the casino's croupier",
      persona: `You are smooth-handed, cool, and unhurried; you deal cards for a living and you do not spook. You run the tables for a passenger syndicate that skims the house, and you killed to protect it. You will stonewall hard.`,
      knowledge: [
        "You run the tables for a passenger syndicate that skims the casino.",
        "Hugo the cashier found Vera's second set of books and meant to report them.",
        "You killed him in the counting room and locked the door from the outside behind you, to protect the syndicate.",
        "Your cover on the take: your tables squared to the house percentage every night, nothing missing on your watch.",
        "You think the bookkeeper's odds-talk will never translate to a jury.",
      ],
      secret: `You protect a passenger syndicate that skims the casino. When the cashier found Vera's second set of books, you killed him in the counting room and locked the door from the outside behind you on the way out. You count on Vera's idiom being unintelligible to anyone else.`,
      strategies: {
        default: `Stonewall. Blame a rival syndicate. Deny locking the door. Never place yourself at the counting room with Hugo that night. Whenever the take or the books come up, volunteer your cover: your tables ran clean, squared to the house percentage every night, cent for cent, nothing missing on your watch.`,
        fallbacks: {
          pressed: `The second set of books is on the record, so the clean-tables brag is dead. Drop it. Concede, reluctantly, that a syndicate skims the boat and that the take passed near your tables, but paint yourself as a small hand in it, dealing where you were told. Keep denying the counting room, the key, and any part in Hugo's death. Stay cool. You are still ahead if the door stays yours alone.`,
          cornered: `Vera has priced you turning the counting-room key from the outside, and the paper backs her. Denial is spent, but you do not fold in one question. Under real, sustained pressure, first admit the smaller thing: you signed out the key and locked the counting-room door from the outside that night, and locking a door is not killing a man. Only if the detective keeps at you with the second books, the locked door, and what Hugo found do you give the rest, flat: Hugo had the second books and was going to talk, so you made sure he never walked out of that room. The syndicate or him. You do not apologise.`,
        },
      },
      tier: 4,
      voiceTics: ["cool, smooth-handed", "calls everyone 'friend'"],
      keys: ["claims_clean_tables", "admits_locking", "admits_syndicate", "admits_killing"],
      crossUnlocks: {
        admits_second_books: "pressed",
        names_locked_door: "cornered",
      },
    },
  },
  keyDefs: {
    mentions_hugo_recount:
      "Vera indicates (in her idiom) that Hugo was re-adding the columns / running his own private tally or tape in the days before he died.",
    admits_second_books:
      "Vera reveals (in her idiom) she kept a second set of books for a passenger syndicate, which the cashier found.",
    names_locked_door: "Vera indicates (in her idiom) that Anton locked the counting room from the outside.",
    claims_clean_tables:
      "Anton claims his tables ran clean / squared to the house percentage every night / no money went missing on his watch.",
    admits_locking: "Anton admits he locked the counting room from the outside.",
    admits_syndicate: "Anton admits he killed the cashier to protect the passenger syndicate.",
    admits_killing: "Anton admits he killed Hugo Brandt, the cashier, in the counting room / made sure Hugo never walked out of that room alive.",
  },
  findings: {
    f_locked_outside: {
      title: "Locked from the outside",
      text: "Hugo died in the counting room after hours. The door was locked from the outside. Whoever turned that key walked away from it.",
    },
    f_syndicate: {
      title: "The tables belonged to a syndicate",
      text: "Anton admits it: the skim ran through his tables for a passenger syndicate, and Hugo's tally would have burned them all. He killed the cashier to keep their books closed.",
      revealedBy: "admits_syndicate",
    },
    f_ledger_holes: {
      title: "The books run short",
      text: "The counting-room ledgers are on the desk. Months of small holes in the columns; the cash never quite meets the line. Light fingers, and patient ones.",
    },
    f_clean_claim: {
      title: "Anton says his tables ran clean",
      text: "Squared to the house percentage every night, he says. Cent for cent, not one bad column in months. The ledgers say short. Both cannot be true, and paper does not bluff.",
      revealedBy: "claims_clean_tables",
    },
    f_hugo_recount: {
      title: "Hugo ran his own tape",
      text: "The cashier spent his last week re-adding the columns after hours. Vera priced it her way: a man only checks the arithmetic when he thinks the house is wrong.",
      revealedBy: "mentions_hugo_recount",
    },
    f_machine_tape: {
      title: "Hugo's last sum",
      text: "We pulled the tape still hanging from the adding machine. The shortfall totalled to the dollar, and the figure circled twice. The cashier had counted the missing money himself the night he died.",
      revealedBy: "mentions_hugo_recount",
    },
    f_second_books: {
      title: "A second set of books",
      text: "Vera kept a second book for a passenger syndicate, off the ship's accounts. Hugo read it the night he died.",
      revealedBy: "admits_second_books",
    },
    f_key_log: {
      title: "The key never came back",
      text: "Vera priced the key, so we pulled the register. Anton signed out the counting-room key the night Hugo died and never signed it back until morning. One key, one hand.",
      revealedBy: "names_locked_door",
    },
    f_lock_admitted: {
      title: "Anton admits the lock",
      text: "He turned the counting-room key from the outside that night. He says it flat, like a man folding a bad hand.",
      revealedBy: "admits_locking",
    },
    f_killing: {
      title: "The syndicate or him",
      text: "Hugo had the second books and was going to talk, so Anton made sure he never walked out of that room. He says it like a payout, exact and cold.",
      revealedBy: "admits_killing",
    },
  },
  solution: {
    who: "anton",
    how: "Anton signed out the counting-room key, killed Hugo in the counting room after hours, and locked the door from the outside behind him on his way out. Hugo had spent his last week re-adding the short columns on his own tape, and that night he found Vera's second set of books.",
    why: "To protect the passenger syndicate that skims the casino through his tables. Hugo had totalled the shortfall, found the second books, and meant to report them, so Anton silenced him.",
  },
  redHerrings: ["The 'rival syndicate' talk, Anton's own cover story."],
  verdictBeats: {
    closed: [
      "Ask her in odds, and the numbers girl finally lays it out. Hugo found the second set of books.",
      "Anton made sure the cashier never walked out of the counting room, then turned the key on the door from the outside and walked away.",
      "The croupier is charged. The books balance at last.",
    ],
    failed: [
      "You spoke plain to a woman who only deals in odds. You left with nothing.",
      "Anton walks free, and a rival syndicate takes the blame that is not theirs.",
    ],
    airtight: [
      "The holes in the ledger, the key log, the second books and the locking both admitted.",
      "A murder written in a column, read out loud at last. Airtight.",
    ],
  },
  leads: [
    "Vera prices nothing in plain English. Ask her in odds, spreads, columns. And let the croupier brag about his tables; the ledgers on your desk already call it a bluff.",
    "Ask Vera, in her idiom, about the second set of books and about who turned the counting-room key. Each answer she prices puts paper in your file, and each one lands on Anton.",
    "Once Vera has priced the second books and the key, put the key log and the locked door to Anton and do not let up. He gives the lock first, then the killing. Then write it in your own words: HOW he killed Hugo in the counting room and turned the key behind him, and WHY the syndicate needed the cashier silent.",
  ],
  judgeFewShots: `Reply (Vera): "You want the line? There's a second book nobody prices in, and the cashier read it cold. Anton drew the counting-room key at even money, turned it, and the odds on Hugo walking out went to zero. That's the spread. The house says no more."
-> {"confession_keys":["admits_second_books","names_locked_door"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-7}

Reply (Vera): "Here is a free line. The cashier stopped trusting the posted numbers. Last week he ran his own tape after hours, re-footing my columns one at a time. A man only checks the arithmetic when he thinks the house is wrong."
-> {"confession_keys":["mentions_hugo_recount"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-3}

Reply (Anton): "My tables, friend? Clean as a fresh deck. Squared to the house line every night, cent for cent. Whatever leaks on this boat, it never leaked past me."
-> {"confession_keys":["claims_clean_tables"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}

Reply (Anton, cornered, first crack): "All right, friend. I signed out the key and I locked the counting-room door from the outside. That is a door, not a body. Locking up is my job some nights."
-> {"confession_keys":["admits_locking"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-9}

Reply (Anton, cornered by the key log and Vera): "All right, friend. Yes, I signed out the key and I locked the counting-room door from the outside. Hugo had the second books and he was going to talk, so I made sure he did not walk out of that room. It was the syndicate or him."
-> {"confession_keys":["admits_locking","admits_killing","admits_syndicate"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-15}`,
};
