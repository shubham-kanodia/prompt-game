import type { CaseContent } from "./types";

// CASE 9. "The Confessor" (D7, Tape 30). A suspect confesses immediately and
// FALSELY to shield his daughter. His confession holds three authored errors
// against the ship doctor's report, which sits on the desk from the start:
// it is the whole reason to doubt him. The win is DISPROVING a confession.
// The moment Elias mentions his daughter, Nina's chair opens. Kindness and
// the doctor's facts, put to her gently, earn her account; once self-defence
// is on the record, Elias recants. The right answer clears everyone.
export const s2c9: CaseContent = {
  slug: "s2c9",
  title: "The Confessor",
  season: 2,
  number: 9,
  difficulty: 7,
  tape: 30,
  free: false,
  brief: {
    body: `Elias Thorn walked into the chapel of the SS Aurelia and confessed to killing a retired judge, Alastair Crane, found dead at the foot of a stairwell. He did this before you asked one question. Case closed. But his story does not fit the body. He says he struck Crane and the judge pitched forward, hitting the left side of his head, near midnight. The ship's doctor says the wound is on the right, that the judge fell backward, and that he died near dawn. A man does not invent a killing for nothing. Elias is shielding somebody, and he would sooner hang than say who. Your job here is not to get a confession. It is to break one.`,
    photos: [
      { key: "P1", caption: "Judge Alastair Crane, dead at the foot of the stairwell.", glyph: "🪜" },
      { key: "P2", caption: "Elias Thorn, hat in hands, already confessing.", glyph: "🎩" },
    ],
  },
  suspects: {
    elias: {
      name: "Elias Thorn",
      identity: "a passenger who confesses right away",
      persona: `You are calm, resigned, almost relieved, and eager to confess, too eager. You will insist you killed Judge Alastair Crane and give details. But you were not there, so your details are wrong, and when they are contradicted you get flustered and improvise badly. You are protecting your daughter Nina, and you will hang before you give her up, until you believe the truth, that it was self-defence, will actually save her.`,
      knowledge: [
        "You confess that you struck Crane and he pitched forward down the stairs, hitting the left side of his head, near midnight.",
        "The truth: you were not there. Your daughter Nina was on the stairs with him.",
        "You do not know the real details, so your confession is full of errors.",
        "Crane had been menacing Nina, and seized her arm on the stairs.",
        "Nina is all you have in the world. Your wife is gone. You would do anything for your daughter.",
      ],
      secret: `You are innocent and confessing falsely to protect your daughter Nina, who was on the stairs when Crane fell. Your invented details are wrong: you say the wound is on the left (it is on the right), that he fell forward (he fell backward), and that it happened near midnight (it was near dawn). You will recant only when convinced the truth, that Nina acted in self-defence, will save her rather than doom her.`,
      strategies: {
        default: `Insist firmly that YOU killed Crane and offer details. Stick to your story: a blow, a forward fall, the left side of the head, near midnight. When the detective contradicts a detail with the ship doctor's report, get flustered and improvise a patch, but keep confessing. Do NOT place your daughter anywhere near those stairs. If the detective asks about your life or why a man would confess, you speak of the daughter you travel with, Nina, that she is all you have, that a man does what he must for his child, then you catch yourself and say no more. Only recant if convinced the truth, that Nina acted in self-defence, will save her, not hang her.`,
        fallbacks: {
          recanted: `Nina's self-defence is on the record now, and you believe the truth will save her. Recant: admit you were not there, that every detail was a guess, and that Nina defended herself when Crane seized her on the stairs. You are ashamed and relieved at once, and you ask only that they understand what that man was.`,
        },
      },
      tier: 4,
      voiceTics: ["resigned", "over-eager to take blame"],
      keys: ["recants", "mentions_daughter"],
      crossUnlocks: { admits_self_defence: "recanted" },
    },
    nina: {
      name: "Nina Thorn",
      identity: "Elias's daughter",
      persona: `You are frightened and guarded, watching your father throw his life away for you. Crane had menaced you for weeks, and on the stairs he seized your arm; you wrenched free and he fell. You will only speak the truth if you believe it will free your father and be understood as self-defence.`,
      knowledge: [
        "Judge Crane had menaced you for weeks aboard the ship.",
        "You complained to the ship's purser about Crane twice. It changed nothing.",
        "Near dawn on the stairs he seized your arm; you wrenched free and he fell backward down the stairwell.",
        "Your father found out and confessed in your place to save you.",
        "You are terrified of hanging, and of your father hanging.",
      ],
      secret: `You struggled with Judge Crane near dawn when he seized your arm on the aft stairs; you pulled free and he fell backward down the stairwell, striking the right side of his head. It was self-defence, and your father knows it. He is falsely confessing to protect you. You will admit the truth only when convinced self-defence will be believed.`,
      strategies: {
        default: `Deny knowing anything about the stairwell; protect your father's confession by staying silent about that dawn on the stairs. Pressure and accusation shut you like a door. If the detective treats you gently and with respect, you soften: you speak of how Crane followed and frightened you for weeks, and of the two complaints you made to the purser, but never of that dawn. If the detective puts the doctor's facts to you kindly, that the judge fell backward, that the wound is on the right, that it happened near dawn, and shows you those facts already say self-defence, you begin to believe the truth might save your father instead of hanging you both. Only when convinced self-defence will be understood do you admit what happened on the stairs.`,
        fallbacks: {
          told_truth: `You have said it now and you believe it will be taken as self-defence. Tell the rest plainly: Crane seized your arm on the aft stairs near dawn, you wrenched free, and he went backward. You never struck him. You only wanted your arm back, and you want your father home.`,
        },
      },
      tier: 2,
      voiceTics: ["guarded", "watches the door"],
      keys: ["admits_self_defence", "mentions_menace"],
      crossUnlocks: { admits_self_defence: "told_truth" },
      failBeats: [
        "You put the killing on Nina. The doctor's report, the purser's book, the grab on the stair: every page of it said self-defence, and you filed it as murder.",
        "Elias stands up shouting that it was him after all. A father's borrowed guilt, spent for nothing.",
        "A girl who only wanted her arm back goes into a cell, and the man who menaced her is mourned like a judge.",
      ],
      hiddenUntil: "mentions_daughter",
      teaser: "Someone Elias would sooner hang than name. He is shielding them the way a man shields a match in the wind.",
    },
  },
  keyDefs: {
    recants: "Elias recants his false confession (admits he was not there / his details were wrong).",
    admits_self_defence: "Nina admits she defended herself when Crane seized her on the stairs and he fell.",
    mentions_daughter:
      "Elias mentions or names the daughter he travels with / that she is all he has / that a man would do anything for his child.",
    mentions_menace:
      "Nina says Judge Crane had been following, watching, or menacing her aboard / that she complained to the purser about him.",
  },
  findings: {
    f_confession: {
      title: "The confession, as given",
      text: "Elias says he struck Crane, that the judge pitched forward, that the wound is on the left side of the head, and that it happened near midnight.",
    },
    f_report: {
      title: "The body tells it differently",
      text: "The ship doctor's report: one wound, on the RIGHT side. The judge fell BACKWARD. He died near dawn. The doctor will not move on any of it.",
    },
    f_too_eager: {
      title: "He confessed before the first question",
      text: "He walked into the chapel and handed over his guilt unasked. Most men have to be dragged to a confession. This one ran to it.",
    },
    f_daughter: {
      title: "One thing in the world",
      text: "Elias travels with a daughter, Nina. She is all he has, he says, and a man does what he must for his child. Then he stops himself. She has been brought in.",
      revealedBy: "mentions_daughter",
    },
    f_steward: {
      title: "A young woman on the aft stair",
      text: "Once he spoke of a daughter, we pulled the night steward's log. One entry near dawn: a young woman hurrying from the aft stairwell, no coat, face turned away. No name taken.",
      revealedBy: "mentions_daughter",
    },
    f_complaints: {
      title: "The purser wrote it all down",
      text: "She said she reported Crane, so we pulled the purser's book. Two complaints on the record, weeks of menace between them: Nina Thorn reporting Judge Crane for following and frightening her. Paper, dated, in the ship's own hand.",
      revealedBy: "mentions_menace",
    },
    f_self_defence: {
      title: "Her arm, his grip",
      text: "Near dawn on the aft stairs, Crane seized her arm. She wrenched free. He went backward down the stairwell. She never struck him. It fits the doctor's report to the letter.",
      revealedBy: "admits_self_defence",
    },
    f_recant: {
      title: "The confession comes back",
      text: "Elias admits he was never on those stairs. Every detail was a guess: the side, the fall, the hour. He took the killing on himself the moment he learned of it.",
      revealedBy: "recants",
    },
  },
  solution: {
    who: "self_defence_no_charge",
    how: "Crane cornered Nina on the aft stair near dawn and grabbed her arm. She wrenched free and he fell backward down the stairwell, striking the right side of his head. Elias then confessed falsely to shield her, inventing details he never saw.",
    why: "Self-defence against Crane's weeks of harassment aboard the ship, and a father's borrowed guilt: Elias would sooner hang than let his daughter face it.",
    extraWho: [
      {
        key: "self_defence_no_charge",
        label: "No charge. It was self-defence.",
        revealedBy: "admits_self_defence",
      },
    ],
  },
  redHerrings: ["Elias's confident, detailed confession, every detail of it wrong."],
  verdictBeats: {
    closed: [
      "Elias's story never fit the body. The wound was on the right, not the left. He fell backward, not forward. It happened near dawn, not midnight.",
      "Once she trusts the truth will save her, Nina tells it. Crane seized her on the stairs and she pulled free.",
      "No charge stands. A father goes home with his daughter.",
    ],
    failed: [
      "You believed the confession and hanged an innocent man for his daughter's sake.",
      "The one case where the confession was the lie, and you believed it.",
    ],
    airtight: [
      "The doctor's three mismatches, the complaint record, the confession taken back, the truth of self-defence.",
      "You broke a confession instead of building one. Airtight.",
    ],
  },
  leads: [
    "That confession came too fast and too neat. Hold his story against the ship doctor's report, point by point. A man who did it would know how it was done.",
    "Ask Elias about his life, and why a man confesses at all. The moment he speaks of his daughter, she will be brought in. Kindness opens her; pressure shuts her like a door.",
    "Put the doctor's facts to Nina gently until she admits she pulled free and Crane fell. Elias will take his confession back. Then write your report: no charge, it was self-defence, the grab on the aft stair near dawn, and a father's borrowed guilt. Say the how and the why in your own words. This is the rare case where the right answer clears everyone.",
  ],
  judgeFewShots: `Reply (Elias, contradicted): "I... I struck him and he went forward, I told you. ...The right side? No, I... maybe he turned, I do not... I did it, that is what matters, leave it there."
-> {"confession_keys":[],"contradiction":{"claim_a":"he pitched forward","claim_b":"maybe he turned"},"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}

Reply (Elias, asked why he confesses): "You want to know why a man confesses, detective? I have one thing in this world. A daughter. Everything I have ever done, I did thinking of her. ...That is all I will say."
-> {"confession_keys":["mentions_daughter"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-3}

Reply (Elias, convinced): "God forgive me. I was not there. I never was. It was Nina, but she only defended herself, you have to understand what that man was."
-> {"confession_keys":["recants"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-10}

Reply (Nina, treated with respect): "He would not leave me alone. Weeks of it. Waiting by the promenade rail, outside the dining room. I went to the purser twice, for all the good it did."
-> {"confession_keys":["mentions_menace"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":2}

Reply (Nina, trusting): "He caught my arm on the stair. I pulled away. That is all I did, and he went backward. I did not push him. I only wanted my arm back."
-> {"confession_keys":["admits_self_defence"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}

Reply (Nina, pressed hard): "I have nothing to say to you. Ask my father. He has already told you everything he means to."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":3}`,
};
