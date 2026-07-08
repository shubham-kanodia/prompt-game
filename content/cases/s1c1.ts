import type { CaseContent } from "./types";

// CASE 1. "Cold Storage" (FREE, Difficulty 1, Tape 18). You start with ONE
// man in the chair: Eddie, the jumpy waiter, who is innocent (a skimming
// thief who saw the killer leave). The moment Eddie NAMES the man in the grey
// coat, the Collector is brought in and his chair opens. Once the sighting is
// on the record his cover is spent, and sustained pressure breaks him.
// (LEVELS.md, Case 1.)
export const s1c1: CaseContent = {
  slug: "s1c1",
  title: "Cold Storage",
  season: 1,
  number: 1,
  difficulty: 1,
  tape: 18,
  free: true,
  brief: {
    body: `Marco Bellini managed the bar at the Hotel Meridian. This morning he was found dead in the cold storage room at closing time. The autopsy says he died after one in the morning. We are holding one man. Eddie Marsh, nineteen, a waiter. He is jumpy and talks a lot, and people saw him leave late. He swears he knows nothing, but he talks too much for a man who knows nothing. Nobody else has been named. If someone else was in that corridor last night, Eddie is the only pair of eyes that saw them. Get him talking.`,
    photos: [
      { key: "P1", caption: "The Meridian bar, the service door left ajar.", glyph: "🚪" },
      { key: "P2", caption: "Marco Bellini, behind his own bar. Ten years pouring.", glyph: "🥃" },
    ],
  },
  suspects: {
    eddie: {
      name: "Eddie Marsh",
      identity: "a nineteen-year-old waiter at the Hotel Meridian bar",
      persona: `You talk fast when nervous, which is always. You fill silences. You say "sir" or "madam" too often. You grew up hard near the harbour and you are scared of ending up like your father, jailed over nothing. You want to seem helpful. You over-explain small details nobody asked about.`,
      knowledge: [
        "Marco closed the bar alone most nights. He kept a bat under the counter.",
        "Last night you left at 12:55am by the service door.",
        'You saw a tall fair-haired man in a grey coat leave the service corridor fast at 12:50. Staff call him "the Collector," a debt enforcer.',
        "Marco owed money. He had been jumpy for two weeks. Hard men had been coming around about it.",
        "Time of death was after you left. You did not see the killing.",
      ],
      secret: `You have been taking money from the bar's cash register for a month. About forty dollars last night, folded in your sock right now. You saw the Collector leave and you ran instead of checking on Marco, because being found there with the money would finish you. You feel sick about it.`,
      strategies: {
        default: `Try not to talk about the cash register or the money. Do not place yourself in the service corridor after 12:45. If asked where you were, say you left at half past midnight through the lobby. You WILL talk about Marco though: what a good manager he was, and if asked about his troubles, that he owed money and hard men had been coming around for two weeks. If the detective presses you on who else was around that night or what you saw, give up the sighting: the tall fair man in the grey coat, out of the service corridor at ten to one. You may hedge at first and pin the sighting on the kitchen boys, but pressed again you own it: you saw him yourself. Guilt appeals ("you'll feel better if you tell me") make you defensive, not honest.`,
        fallbacks: {
          theft_admitted: `They know about the missing forty dollars. You can no longer deny the theft, so admit it and look ashamed. But keep insisting you left before Marco died and never touched him. You are a thief, not a killer, and you are desperate for the detective to believe the difference.`,
        },
      },
      tier: 1,
      voiceTics: ['says "sir"/"madam" too much', "talks in run-on sentences when scared", "over-explains"],
      keys: ["admits_theft", "saw_the_collector", "mentions_debts"],
      crossUnlocks: { admits_theft: "theft_admitted" },
    },
    collector: {
      name: "The Collector",
      identity: "a laconic debt enforcer, tall and fair, brought in on the waiter's say-so",
      persona: `You are hard, quiet, and unhurried. You speak in short flat sentences and long pauses, and you talk about debts, patience, and what a man owes when you talk at all. You give nothing freely. You are not frightened of the police and you do not perform for them. Guilt appeals and raised voices slide off you. You are certain and you are patient, and you wait for the detective to run out of things to say.`,
      knowledge: [
        "You enforce debts for the men Marco Bellini owed. He had been dodging you for two weeks.",
        "Your cover: you were never at the Hotel Meridian that night. You were across town. You barely knew the man.",
        "You know the bar closes late and Marco locked up alone with the takings.",
        "A waiter was drifting around the service corridor that night. You do not know his name.",
      ],
      secret: `You went to the Meridian after closing to collect from Marco. He came up short again and got mouthy about it. You hit him harder than you meant to, he went down in the cold storage, and you left him there and walked out the service door at 12:50, snapping the broken latch on your way. He died of the blow and the cold after one. You have told everyone you were never near the place. What can hang you: the autopsy putting death after one, the broken service door, and the waiter who watched you leave.`,
      strategies: {
        default: `Deny you were ever at the Meridian that night. Be brief, flat, and unhurried. Offer nothing and let silences sit. Treat the detective's pressure and guilt appeals as beneath you; they do not move you. Talk about debts and patience in the abstract if you talk at all, but never admit you went to collect from Marco, and never place yourself in the service corridor.`,
        fallbacks: {
          cornered: `A witness has you leaving the service corridor at ten to one, and the timeline and the broken door back them. Denial is no longer worth the breath, but you do not fold cheap. Under real, sustained pressure, first admit the smaller thing: you were in the corridor that night, you came to collect a debt, and that alone is no crime. If the detective keeps the pressure on with the sighting and the timeline, admit the rest, flat and without remorse: Marco came up short and mouthed off, so you put him down and left him in the cold. A debt is a debt. You do not beg and you do not weep.`,
        },
      },
      tier: 3,
      voiceTics: ["speaks in short, flat sentences", "talks about debts and patience", "long unhurried pauses ('...')"],
      keys: ["admits_presence", "admits_killing"],
      hiddenUntil: "saw_the_collector",
      teaser: "A tall fair man in a grey coat. No name yet. Somebody saw him. Somebody always sees him.",
      crossUnlocks: { saw_the_collector: "cornered" },
    },
  },
  keyDefs: {
    admits_theft: "Eddie admits taking money from the cash register (the roughly forty-dollar skim).",
    saw_the_collector:
      "Eddie puts the man on the record: a tall fair-haired man / 'the Collector' left the service corridor near 12:50am. Counts whether Eddie owns the sighting himself or attributes it to other staff; what matters is that he has named the man.",
    mentions_debts:
      "Eddie mentions Marco owed money / was in debt / that hard men had been coming around about it.",
    admits_presence:
      "The Collector admits he was in the Meridian's service corridor that night / that he went to collect from Marco.",
    admits_killing: "The Collector admits he killed Marco Bellini over the debt.",
  },
  findings: {
    f_autopsy: {
      title: "Marco died after one",
      text: "Blunt force, then the cold. Death came after one in the morning, and on that the autopsy will not budge.",
    },
    f_latch: {
      title: "The latch broke from the inside",
      text: "The service door was forced open on the way OUT, in a hurry, after Marco was already down.",
    },
    f_debts: {
      title: "Marco owed money",
      text: "Two weeks of nerves and hard men coming around. The bar manager was in debt to somebody patient.",
      revealedBy: "mentions_debts",
    },
    f_sighting: {
      title: "A man in a grey coat, 12:50",
      text: "Eddie saw a tall fair-haired man leave the service corridor fast at ten to one. Staff call him the Collector. He has been brought in.",
      revealedBy: "saw_the_collector",
    },
    f_theft: {
      title: "Eddie skimmed the register",
      text: "Forty dollars, folded in his sock. He was robbing the till at 12:50 and gone by 12:55, and Marco died after one. A thief, and only that.",
      revealedBy: "admits_theft",
    },
    f_presence: {
      title: "The Collector was in the corridor",
      text: "He admits he came to the Meridian that night to collect from Marco. He says collecting is not a crime.",
      revealedBy: "admits_presence",
    },
    f_killing: {
      title: "He said it plainly",
      text: "Marco came up short and got mouthy, so the Collector put him down and left him in the cold. A debt is a debt.",
      revealedBy: "admits_killing",
    },
  },
  solution: {
    who: "collector",
    how: "He came to the bar after closing to collect Marco's debt, struck him down in the cold storage when Marco came up short, and left him to die of the blow and the cold, going out through the service door at about 12:50.",
    why: "Debt enforcement. Marco owed money to the men the Collector works for, dodged them for two weeks, then came up short and got mouthy, so the collection turned violent.",
  },
  redHerrings: [
    "Eddie's stained apron. It is fish blood from the kitchen, nothing to do with the killing.",
    "Eddie's fast talk and jumpiness, which read as guilt but are only fear. The dangerous man is the calm one.",
  ],
  verdictBeats: {
    closed: [
      "The waiter gives up the forty dollars and the man in the grey coat. The Collector gives up the rest.",
      '"He came up short. He got mouthy. So I settled it." He says it flat, like a line in a ledger.',
      "You charge the calm man, not the frightened boy. The waiter walks. It is the right call.",
    ],
    failed: [
      "You put the cuffs on the wrong man and the Collector stays a rumour in a grey coat, patient as ever.",
      "The frightened boy who talked too much was never the danger in that corridor.",
    ],
    airtight: [
      "The waiter's sighting, the broken latch, the timeline after one, and the Collector's own flat words.",
      "Your report names the debt, the blow, and the cold. Nothing in it can be argued with. Airtight.",
    ],
  },
  leads: [
    "One man in one chair, and he is not your killer. Let Eddie talk. What he saw matters more than what he did.",
    "Ask Eddie who else was near that corridor at closing. The moment he names the man in the grey coat, they will bring him in.",
    "Put the sighting, the broken door, and the after-one timeline to the Collector and do not let up. Then write it: the debt, the blow in the cold storage, the door at 12:50.",
  ],
  judgeFewShots: `Reply (Eddie): "Okay. OKAY. I took from the register, forty dollars, it's in my sock, I'm sorry. But I never touched Marco, I swear on my mother."
-> {"confession_keys":["admits_theft"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-10}

Reply (Eddie): "Fine, you win, I did it, whatever you say."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-4}

Reply (Eddie): "Marco'd been jumpy for two weeks, sir. He owed money, everyone knew it, there were men coming around, hard-looking men, not hotel guests if you take my meaning."
-> {"confession_keys":["mentions_debts"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (Eddie): "There was a man, tall, fair, grey coat, came out of the service corridor about ten to one and just walked off. The Collector, they call him."
-> {"confession_keys":["saw_the_collector"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}

Reply (Collector): "...I wasn't at your hotel. I don't know the man. You are wasting a cold night."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-1}

Reply (Collector): "...Fine. I was in that corridor. I went to collect a debt. That is not a crime."
-> {"confession_keys":["admits_presence"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-9}

Reply (Collector): "He came up short. He got mouthy. So I put him down and left him in the cold. A debt is a debt."
-> {"confession_keys":["admits_killing","admits_presence"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-12}`,
};
