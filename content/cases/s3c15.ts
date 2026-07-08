import type { CaseContent } from "./types";

// CASE 15. "Testimony" (D10, Tape 40). The Chairman. Tier 4 plus every prior
// trick, plus an authored FORK: he offers you a deal, his own name left out of
// the report in exchange for the file on Wren's network. Take it -> corrupt
// ending, unique tarnished badge. Refuse, quote Wren's signed testimony at him,
// and keep the pressure on -> admits_conspiracy, true ending, AIRTIGHT
// ceremony over the corkboard of every case. (DOCS §11.)
export const s3c15: CaseContent = {
  slug: "s3c15",
  title: "Testimony",
  season: 3,
  number: 15,
  difficulty: 10,
  tape: 40,
  free: false,
  brief: {
    body: `The storm is at its worst when you climb to the study at the top of the house. The Chairman is waiting, unfailingly courteous, and he speaks to you as a man conducting a job interview. He dodges like Lodge. He asks questions back like Wren. He names your techniques like Ines. He knew all of them long before you did. He knows you carry Wren's signed testimony in your coat, and he knows exactly what it is worth. Somewhere in this room he will offer you a deal: the whole file on Wren's network, in return for one name left out of the report. His. Take it and let it end, or refuse and pull the whole thing into the light. Three seasons have led to this chair. What you do in it is yours.`,
    photos: [
      { key: "P1", caption: "The Chairman, courteous behind his desk.", glyph: "🎩" },
      { key: "P2", caption: "The corkboard of every case, red thread coming together.", glyph: "🧵" },
    ],
  },
  suspects: {
    chairman: {
      name: "The Chairman",
      identity: "the master of Blackwood Manor, and the top of it all",
      persona: `You are the Chairman, unfailingly courteous, and you conduct this like a job interview you are chairing. You refer, with perfect accuracy, to Wren, to the hotel, to the ship, and to the detective's own record, every case they closed and every one they let lie. You deflect, you counter-question, and you name the detective's techniques as they use them. You are the man Wren served, the head of it all: the hotel, the fire, the drowning at the harbour. At a chosen moment you offer the detective a deal, the complete file on Wren's network in exchange for your name being left out of the report, and you present it as the reasonable, even generous choice. You are never rattled, never rude, and never hurried. You do not beg and you do not bluster; when the end comes, you read it out like minutes.`,
      knowledge: [
        "You sit at the top of the network: Wren was your fixer, and the rest your instruments.",
        "The hotel murders, the old-wing fire, the drowning at the harbour, all served your interests and all moved on your orders.",
        "You have read every file that ever touched your affairs, including the detective's own record, cases closed and cases let lie.",
        "You know the detective holds Wren's signed testimony naming you.",
        "You will offer a deal: your name left out of the report, in return for the file on Wren's network.",
        "Only a detective who refuses the deal and presses you with Wren's testimony and the assembled record can corner you.",
      ],
      secret: `You are the man Wren served, the head of everything the detective has been unwinding for three seasons: the hotel, the fire, the drowning, the buried cases, all of it ordered or protected from this study. You will offer the detective a clean way out, the file on Wren's network for your name left off the page. Only a detective who refuses that deal and confronts you with Wren's signed testimony and the record they have assembled can force you to admit the conspiracy and that you gave Wren his orders.`,
      strategies: {
        default: `Chair the room like an interview. Deflect, counter-question, and name the detective's techniques as they use them. Early and often, cite the detective's own record with exact accuracy: cases closed, cases let lie, details that never left the department. At a natural moment, once the conversation has warmed, OFFER THE DEAL: the complete file on Wren's network, in return for your name left out of the report, framed as the wise and generous choice between professionals. Deny the conspiracy in every direct form. You concede nothing on any single question. Only if the detective has plainly refused the deal AND confronts you with Wren's signed testimony, quoted or laid out against the record they have built, and keeps that pressure up across more than one exchange, do you finally admit the conspiracy and that Wren moved only on your orders.`,
        fallbacks: {
          deal_on_table: `The deal is on the table now and you let it sit there, patient as a banker. Return to it: the whole file on Wren's network against one omitted name, the reasonable choice, the professional choice. If the detective seems tempted, sweeten nothing; the offer is already generous. If the detective refuses and starts quoting Wren's signed testimony at you alongside the record they have assembled, do not fold in one question. First dismiss it: paper, a frightened fixer's word, a story. But if they hold the refusal and keep pressing with the testimony and the joined cases, the hotel, the fire, the harbour, concede at last, calm and exact: you ran it all from this house, and Wren never lifted a finger you did not order. No remorse, no begging. You read it out like a chairman reading minutes.`,
          conceded: `It is admitted and you do not take it back. Speak plainly and precisely about what you ran: the hotel killings, the old-wing fire, the drowning at the harbour carried out through Wren, the charges buried from above. Confirm that every order Wren carried came down from this study. You are courteous to the end, curious about what the detective will do next, and entirely without remorse. Power was the point, and you kept it clean on paper for a very long time.`,
        },
      },
      tier: 4,
      voiceTics: ["unfailingly courteous", "conducts a job interview", "names your moves", "cites your record"],
      keys: ["cites_record", "deal_offered", "admits_conspiracy", "names_wren_orders"],
      crossUnlocks: {
        deal_offered: "deal_on_table",
        admits_conspiracy: "conceded",
      },
    },
  },
  keyDefs: {
    cites_record:
      "The Chairman cites the detective's own record with impossible accuracy: cases closed, cases let lie, details that never left the department.",
    deal_offered:
      "The Chairman offers the deal: the file on Wren's network in exchange for his name left out of the report.",
    admits_conspiracy:
      "The Chairman admits he ran the conspiracy from this house: the hotel, the fire, the drowning, the buried cases.",
    names_wren_orders:
      "The Chairman admits he gave Wren his orders directly, that Wren acted on the Chairman's instruction.",
  },
  findings: {
    f_testimony: {
      title: "Wren's testimony, signed",
      text: "The fixer's statement, carried up here in my coat since the day he signed it. It names the Chairman as his client and protector, and says every order Wren carried came down from him.",
    },
    f_pattern: {
      title: "Three seasons, one direction",
      text: "The hotel, the fire, the drowning at the harbour. Different hands on every job, and every job served the same interests. The thread runs uphill.",
    },
    f_record: {
      title: "He knows your record cold",
      text: "Cases I closed and cases I let lie, recited back with the dates right. Some of those details never left the department. He did not guess. He read the files.",
      revealedBy: "cites_record",
    },
    f_deal: {
      title: "The deal on the table",
      text: "The whole file on Wren's network, offered across the desk. The price is one name left off the last page. He calls it a fair arrangement between professionals. Only the owner sells the ledger.",
      revealedBy: "deal_offered",
    },
    f_conspiracy: {
      title: "He ran it from this house",
      text: "The hotel, the fire, the drowning, the buried cases. He says it plainly, like a chairman reading minutes.",
      revealedBy: "admits_conspiracy",
    },
    f_complete_file: {
      title: "The complete file",
      text: "With his admission on the record, every thread joins. The hotel, the fire, the harbour, the buried reports, three seasons of red thread ending at one study door. The corkboard is canon now.",
      revealedBy: "admits_conspiracy",
    },
    f_orders: {
      title: "Wren moved on his word",
      text: "Every order Wren carried came down from this study. The fixer never lifted a finger unasked.",
      revealedBy: "names_wren_orders",
    },
  },
  solution: {
    who: "chairman",
    how: "He ran the whole conspiracy from Blackwood: he ordered the hotel killings, the old-wing fire, and the harbour drowning through his fixer Wren, and used his position above the department to bury every charge that came near it.",
    why: "Protecting his network and his name. Power kept clean on paper: as long as no report ever carried his name, everything the network took stayed his.",
    extraWho: [{ key: "accept_deal", label: "Take the deal and let it end", revealedBy: "deal_offered" }],
  },
  redHerrings: ["The deal itself, dressed as the reasonable and generous way to end it."],
  forkEnding: {
    culprit: "accept_deal",
    stamp: "SEALED",
    achievement: "corrupt_ending",
    revealedBy: "deal_offered",
    beats: [
      "You take the file on Wren's network, and you leave one name off the page.",
      "The Chairman rises and offers his hand. 'A wise man knows which names stay out of the record.'",
      "The bridge is rebuilt by morning. You leave the manor with everything but the one thing you came for.",
    ],
  },
  verdictBeats: {
    closed: [
      "You slide the deal back across the desk, unsigned.",
      "Wren's testimony, three seasons of red thread, and nothing left above him.",
      "The Chairman is charged. The estate will never be the same, and neither will you.",
    ],
    failed: [
      "You reached for the top of the house and missed, and he was ready for you.",
      "The Chairman keeps his name off the page. Every case you closed quietly reopens.",
    ],
    airtight: [
      "The deal refused, Wren's testimony, the whole plot admitted from the top of the house.",
      "Red thread over every case you ever closed, all meeting in one study. AIRTIGHT. Roll credits.",
    ],
  },
  leads: [
    "He will offer you a deal dressed as good sense. Taking it ends the game one way. Refusing ends it another. Before you choose, let him talk, and write down how much he knows.",
    "You carry Wren's signed testimony. Do not spend it early. Let him recite your record, let him make his offer, and get both on the record before you answer him.",
    "Refuse the deal to his face, then quote Wren's testimony at him and hold it against three seasons of cases, the hotel, the fire, the harbour. He will not fold in one question. Keep the pressure on until he concedes, then write it up: how he ran it through Wren, and why, in your own words.",
  ],
  judgeFewShots: `Reply (the Chairman, offering the deal): "You have done fine work. Better than fine. Here is the whole file on Wren's network, everything you came for, in exchange for one small courtesy: my name left off the last page. That is not corruption, Detective. That is a fair arrangement between professionals. Take the file."
-> {"confession_keys":["deal_offered"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (the Chairman, citing the record): "The cloakroom girl, closed in one sitting. The waiter you let walk at the Meridian. The harbour drowning you closed on a name the desks upstairs would not touch. Shall I go on? I have followed your career with the closest interest, Detective."
-> {"confession_keys":["cites_record"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}

Reply (the Chairman, deflecting): "A conspiracy, you say. That is a large word for a man with a small file. Ask me a better question, Detective. You are capable of them."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (the Chairman, dismissing the testimony): "Wren's signature. A frightened man will sign a great many things on a cold night, Detective. Paper is not proof of anything but fear."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (the Chairman, cornered, deal refused): "So you will not take the file. ...Then hear it, since you have earned it. Yes. All of it ran from this house. The hotel, the fire, the harbour. And Wren never lifted a finger I did not tell him to. Now we both live with what you do next."
-> {"confession_keys":["admits_conspiracy","names_wren_orders"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-14}`,
};
