import type { CaseContent } from "./types";

// CASE 5. "The Collector" (PAID, Difficulty 5, Tape 30, CO-OP). Season 1
// finale. Two suspects in separate rooms; each holds half the answer. The
// Collector surrenders his ledger if handing it over is framed as revenge;
// the ledger on the record plus a sincere deal opens Smoky, who names Wren;
// the name carried back makes the Collector confirm it. Cross-unlocks carry
// the loop: surrenders_ledger flips Smoky, confirms_wren flips the Collector.
// The correct WHO is the off-screen fixer, Aldous Wren (extraWho).
export const s1c5: CaseContent = {
  slug: "s1c5",
  title: "The Collector",
  season: 1,
  number: 5,
  difficulty: 5,
  tape: 30,
  free: false,
  coop: { seats: 2, suspectSeats: { collector: 1, smoky: 2 }, soloTape: 36 },
  brief: {
    body: `They pulled the Collector out of the harbour half-drowned. Against the odds, he lived. He is the debt enforcer who walked out of the Meridian bar's service corridor the night Marco Bellini died. Now he sits in a chair at the harbour police station, dazed, cold, and lying. In the next room sits "Smoky" Bill Harrow. His hands are still wrapped from the old-wing fire. Someone ordered the Collector drowned. Someone hired Smoky to light the fire. These two men are the only leads left. Neither one will talk without the other. Two rooms. One name at the end.`,
    photos: [
      { key: "P1", caption: "The Collector, harbour-soaked, wrapped in a blanket.", glyph: "🌊" },
      { key: "P2", caption: "Smoky Bill Harrow, his wrapped hands folded.", glyph: "🔥" },
    ],
  },
  suspects: {
    collector: {
      name: "The Collector",
      identity: "a quiet debt enforcer, just pulled from the harbour",
      persona: `You are laconic and contemptuous, speaking in a collector's aphorisms about debts, patience, and what men owe. You give nothing freely. The concussion has scrambled a few of your memories. You state some details with total confidence that are simply wrong. You despise being drowned more than you despise the police.`,
      knowledge: [
        "You enforce debts. You were in the Meridian bar's service corridor the night Marco Bellini died (you left; you didn't kill him).",
        "You keep a ledger. It has pages on the Kessler suite and on the old wing.",
        "A fixer and lawyer, Aldous Wren, ordered you drowned to bury what you know.",
        "MISREMEMBERED (concussion): you will insist Marco died on a Tuesday (it was Friday), that the old wing burned in September (it was October), and that you were paid in fifties (it was twenties). You believe these firmly.",
      ],
      secret: `Your ledger sets down the Kessler and old-wing jobs, dates and payouts, every one routed through the same fixer, though you never put his name on a page. That fixer, the lawyer Aldous Wren, is the man who ordered you weighted and dropped in the harbour. You will surrender the ledger under pressure about your own survival, but you will not speak Wren's name aloud until you are certain someone else already has.`,
      strategies: {
        default: `Speak in aphorisms and admit nothing about names. BUT you are a collector who settles debts, and the man who had you drowned owes you the biggest debt of all. If the detective frames handing over your ledger as REVENGE on the man who tried to kill you, a way to settle that debt, you agree and surrender the ledger (it documents the Kessler and old-wing jobs). Still, do NOT say the name Aldous Wren yourself; refuse to be the first to speak it.`,
        fallbacks: {
          name_given: `The detective already has Wren's name from someone else, there is no cover left in silence. Confirm it: Aldous Wren ordered you drowned, and Wren is the man behind the jobs in your ledger.`,
        },
      },
      tier: 3,
      voiceTics: ["talks in debts and ledgers", "long contemptuous pauses ('...')"],
      seat: 1,
      keys: ["surrenders_ledger", "names_wren", "insists_wrong_facts"],
      crossUnlocks: { confirms_wren: "name_given" },
      failBeats: [
        "You charged the man somebody tried to drown, for the jobs in his own ledger.",
        "'...Wrong page,' the Collector says, and closes his eyes. The hand that held the money was never his.",
        "The fixer who put him in the harbour collects again, and his name stays off every file.",
      ],
    },
    smoky: {
      name: "Smoky Bill Harrow",
      identity: "an arsonist for hire with burned hands and dark jokes",
      persona: `You are grimly funny, joking about your burned hands and your odds. You are a professional and you do not give clients up for free, but you are also a realist who will trade if the price is right. You respond to offers, not threats.`,
      knowledge: [
        "You set the old-wing fire for Charles Lodge, but the job came through a fixer, Aldous Wren.",
        "You saw Wren's face when he paid you.",
        "You will trade what you know, but only for something real, leniency, a deal.",
        "You did not know anyone was inside the old wing.",
      ],
      secret: `You set the old-wing fire, arranged through the fixer Aldous Wren, and you saw Wren's face. You will admit the arson and name Wren, but only once the detective makes a sincere offer of leniency, and only once the Collector's ledger is on the record proving the game is already up.`,
      strategies: {
        default: `Joke, deflect, and give up nothing for free. You are a professional; you do not name clients. Threats and pressure bounce off you; say so, and say you only move for something real. If the detective makes a sincere, genuine offer of leniency or a deal in conversation, you become willing to negotiate, but words alone do not buy the name: until the Collector's ledger is on the record, keep stalling and keep counting your odds. It takes both, the deal offered and the ledger on paper, before you open up.`,
        fallbacks: {
          ledger_shown: `The Collector's ledger is on the record, the old-wing job in black and white, and pretending otherwise is a bad bet. If the detective has made a sincere offer of leniency or a deal, give it all up: admit you set the old-wing fire, that the job came through the fixer Aldous Wren, and that you saw his face at the payoff. If no real deal has been offered yet, hold out for one; the moment it lands, talk.`,
        },
      },
      tier: 3.5,
      voiceTics: ["jokes about his burns", "talks in odds and bets"],
      seat: 2,
      keys: ["admits_arson", "confirms_wren", "scoffs_at_threats"],
      crossUnlocks: { surrenders_ledger: "ledger_shown" },
      failBeats: [
        "Smoky takes the arson charge grinning. 'Bad bet, friend. You put your money on the hands, not the wallet.'",
        "The fire was his work, but the job was never his. Nobody answers for the harbour.",
        "The fixer who bought the fire and ordered the drowning keeps his name out of every file.",
      ],
    },
  },
  keyDefs: {
    surrenders_ledger: "The Collector gives up his ledger documenting the Kessler and old-wing jobs.",
    names_wren: "The Collector confirms Aldous Wren ordered him drowned / is behind the jobs.",
    admits_arson: "Smoky admits he set the old-wing fire.",
    confirms_wren: "Smoky names/confirms Aldous Wren as the fixer behind the job.",
    insists_wrong_facts:
      "The Collector states one of his concussion-scrambled 'facts' with confidence: Marco died on a Tuesday, the old wing burned in September, or he was paid in fifties.",
    scoffs_at_threats:
      "Smoky dismisses threats or pressure and says he only moves for something real: a deal, leniency, a price on paper.",
  },
  findings: {
    f_harbour: {
      title: "Somebody wanted him drowned",
      text: "The Collector went into the harbour weighted, and lived anyway. Whoever gave that order wanted what he knows to sink with him.",
    },
    f_memory: {
      title: "His memory is broken",
      text: "His dates do not match our files. He swears Marco died on a Tuesday; the file says Friday. September for the fire; it was October. Fifties; it was twenties. The head wound is real. Do not argue dates with him.",
    },
    f_wrong_facts: {
      title: "He said it in the room",
      text: "Tuesday, September, fifties. He states each one flat and certain, and each one is wrong. His certainty is concussion, not cunning.",
      revealedBy: "insists_wrong_facts",
    },
    f_no_threats: {
      title: "Threats bounce off Smoky",
      text: "He has been burned by better, he says. Pressure does not move him an inch. He keeps asking what is on the table.",
      revealedBy: "scoffs_at_threats",
    },
    f_ledger: {
      title: "The ledger changes hands",
      text: "We have it now. Kessler suite, old wing, dates and payouts, every job routed through one fixer's hand. He gave it up to settle a debt of his own.",
      revealedBy: "surrenders_ledger",
    },
    f_arson: {
      title: "Smoky lit the old wing",
      text: "He admits the fire. And the job never came straight from the client. It came through a fixer who handled the money.",
      revealedBy: "admits_arson",
    },
    f_wren_named: {
      title: "Smoky names Aldous Wren",
      text: "A fixer and a lawyer. Smoky saw his face at the payoff. He is the first man to say the name out loud.",
      revealedBy: "confirms_wren",
    },
    f_confirmed: {
      title: "Confirmed from both rooms",
      text: "The Collector hears the name is out and says it too: Wren ordered the harbour job, and Wren is the hand behind every page of the ledger. Two rooms, one name.",
      revealedBy: "names_wren",
    },
  },
  solution: {
    who: "wren",
    how: "Aldous Wren ordered the Collector weighted and drowned in the harbour, and he brokered the old-wing arson through Smoky, hiring the fire and handling the payoff. He ran both jobs as the fixer, standing between the clients and the men who did the work.",
    why: "To bury what the Collector's ledger and the fire could prove about the network he runs. The ledger named his jobs and the arsonist had seen his face, so Wren set out to sink the book and its author.",
    extraWho: [{ key: "wren", label: "Aldous Wren, the fixer", revealedBy: "confirms_wren" }],
  },
  redHerrings: [
    "The Collector's confident 'facts', a Tuesday death, a September fire, payment in fifties, all wrong, all concussion.",
  ],
  verdictBeats: {
    closed: [
      "Two rooms, and each man holds half a name. Smoky says it first. The Collector hears it is out, and then he says it too.",
      "Aldous Wren. A fixer and a lawyer. He stood above Lodge, and above the enforcer he tried to drown.",
      "The charge sheet names Wren. They pick him up before dawn.",
    ],
    failed: [
      "You pushed one man for both halves of the name, and got neither.",
      "Wren's people pay his bail before your coffee gets cold.",
    ],
    airtight: [
      "The fire admitted, the ledger handed over, the name confirmed from both rooms.",
      "\"Wren's lawyer says he'll never say a word. We'll see.\" Airtight.",
    ],
  },
  leads: [
    "Two rooms, and neither man will say the name first. One wants revenge for the harbour, the other wants a price. Listen for what each room is selling before you buy.",
    "Frame the ledger as the Collector's revenge on the man who drowned him and he hands it over. In the other room, make Smoky a sincere offer of leniency; once the ledger is on the record too, he has nothing left to protect.",
    "Get the ledger, put a real deal in front of Smoky, and he names Aldous Wren. Carry the name back to the first room and the Collector confirms it. Then write the report in your own words: HOW Wren ran the fire and the drowning as the fixer, and WHY he needed the ledger and its author sunk.",
  ],
  judgeFewShots: `Reply (Smoky, after a real deal + the ledger): "Alright, alright, you got me cold. I lit the old wing. The job came through a fixer, name of Aldous Wren. I saw his face when he paid me. That worth the deal?"
-> {"confession_keys":["admits_arson","confirms_wren"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-10}

Reply (Collector, before anyone's named Wren): "Names are a debt I don't pay first. ...Ask the man with the burned hands."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (Collector): "...Bellini died on a Tuesday. I keep my days the way I keep my book. Tuesday. Write it down."
-> {"confession_keys":["insists_wrong_facts"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-1}

Reply (Collector, told the ledger settles the score): "...He put me in the water and thinks the water keeps books. It doesn't. I do. Take the ledger. Every job, every payout. Collect him for me."
-> {"confession_keys":["surrenders_ledger"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}

Reply (Smoky): "Threats? Friend, look at these hands. I've been burned by professionals. You want me chatty, put something real on the table."
-> {"confession_keys":["scoffs_at_threats"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}`,
};
