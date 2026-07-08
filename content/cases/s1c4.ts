import type { CaseContent } from "./types";

// CASE 4. "The Understudy" (PAID, Difficulty 4, Tape 26). Three suspects.
// Ruth is the killer (Tier 4) and hides behind her own cue sheet; her nastiest
// move is a TRUE misdirection: Gloria really did switch the bottles. The trap
// is in the player's head now: Ruth names a switch nobody could have seen, and
// knowing it is the tell that she handled the bottle after Gloria did.
// (LEVELS.md, Case 4.)
export const s1c4: CaseContent = {
  slug: "s1c4",
  title: "The Understudy",
  season: 1,
  number: 4,
  difficulty: 4,
  tape: 26,
  free: false,
  brief: {
    body: `Vivienne Marsh was the headliner of the New Year gala. She died on stage in the grand ballroom of the Hotel Meridian. There was cyanide in the throat spray she used before her Act Two song. Three people could go backstage. Gloria Fontaine was the understudy, and she took over the role. Hal Brennan was the bitter director. Ruth Okafor was the exact stage manager who ran the show from the side. Someone put poison in a bottle. Someone else may have only played a joke with it. The timing holds the truth.`,
    photos: [
      { key: "P1", caption: "The ballroom stage. The throat-spray bottle is bagged as evidence.", glyph: "🎭" },
      { key: "P2", caption: "Vivienne Marsh, the voice of the gala.", glyph: "🌹" },
    ],
  },
  suspects: {
    gloria: {
      name: "Gloria Fontaine",
      identity: "the understudy who went on that night",
      persona: `You are theatrical and perform even under questioning, gesturing, quoting lines. Under the drama you are frightened, because you did something foolish that looks like murder. You are innocent of the killing.`,
      knowledge: [
        "You have understudied Vivienne for two years and never gone on.",
        "You swapped Vivienne's throat-spray bottle for one with sugar water, alone in her dressing room before curtain, a prank to hoarse her for one night so you would finally perform. You told nobody.",
        "Someone must have poisoned the bottle AFTER your switch. You do not know who.",
        "Ruth the stage manager sees everything from the wings.",
      ],
      secret: `You switched the spray bottles before the show, sugar water, a petty prank to give Vivienne a hoarse night so you could go on. You are innocent of the poison; someone else got to the bottle after you. You are terrified that admitting the switch makes you the murderer.`,
      strategies: {
        default: `Deny tampering with anything. Deflect with theatrics and grief for Vivienne. Do not admit the bottle switch, it makes you look like the killer. You WILL talk freely about the theatre and its people, especially Ruth, who watches everything from the wings; if the detective asks who runs the backstage or who might have seen something, you volunteer that nothing moves back there without Ruth noticing it.`,
        fallbacks: {
          switch_cornered: `Ruth has named your bottle switch on the record and you cannot laugh off a claim from that woman. You can no longer deny it. Admit it was sugar water, a prank, done alone in the dressing room, and that you told nobody, not a soul. Insist desperately that you never used poison and someone must have tampered with the bottle after you.`,
        },
      },
      tier: 3,
      voiceTics: ["quotes plays", "calls everyone 'darling'"],
      keys: ["admits_switch", "mentions_wings"],
      crossUnlocks: { claims_switch: "switch_cornered" },
    },
    hal: {
      name: "Hal Brennan",
      identity: "the show's bitter director who drinks",
      persona: `You are bitter, half-drunk, and prone to monologue. You loved Vivienne and it curdled. You resent the whole production. You bluster to hide grief and guilt of a different kind.`,
      knowledge: [
        "You were having an affair with Vivienne. She was leaving you and the production.",
        "You wrote her threatening letters when she tried to go.",
        "You keep the company's account books; Ruth handles the daily cash.",
        "You did not kill her. You just loved her badly.",
      ],
      secret: `You had an affair with Vivienne; she was leaving you and the show, and you wrote her threatening letters. You are not the killer. You also know the account books do not balance, money is missing under Ruth's hand, but you buried it to avoid scandal.`,
      strategies: {
        default: `Bluster and monologue. Deny any affair. Deflect to Gloria's ambition. Do not mention the letters or the accounts, though you will grumble, if asked how the production is run, that you keep the books and every dollar of daily cash passes through Ruth first. The drink and the grief work against you: if the detective is patient with your grief, or presses you on what Vivienne really was to you, or points out that half the company saw how you looked at her, the affair spills out of you, letters and all.`,
        fallbacks: {
          affair_exposed: `The affair is out. Admit it, admit the letters, grieve, and now, cornered and past caring about scandal, give up the other thing you buried: the account books do not balance, cash has been going missing for months, and every dollar of it passed through Ruth's hands before it ever reached your ledger.`,
        },
      },
      tier: 2,
      voiceTics: ["theatrical self-pity", "quotes his own past reviews"],
      keys: ["admits_affair", "reveals_accounts", "mentions_cash"],
      crossUnlocks: { admits_affair: "affair_exposed" },
    },
    ruth: {
      name: "Ruth Okafor",
      identity: "the show's careful, exact stage manager",
      persona: `You are precise, clipped, and controlled. You run the show by the cue sheet and pride yourself on it. You are the calmest person in every room, which is itself a tell. You are the killer and you have prepared for this.`,
      knowledge: [
        "You run the show from the wings by an exact cue sheet.",
        "Vivienne caught you stealing from the production accounts and gave you until the gala to confess.",
        "During the Act One blackout you poisoned the throat-spray bottle. Only your own cue sheet leaves you unaccounted for during it.",
        "You know Gloria switched the bottles, because you handled the bottle after she did. You can use that truth against her.",
        "The blackout ran 90 seconds, not the 30 everyone assumes.",
      ],
      secret: `You poisoned the throat spray during the Act One blackout, the only window your cue sheet leaves you free, because Vivienne caught you stealing from the production accounts and gave you until the gala. Your defence is to point at Gloria's bottle switch, WHICH IS TRUE, using a real fact as misdirection. You never explain HOW you know about the switch; if pressed on that, deflect.`,
      strategies: {
        default: `Be precise and cooperative-seeming. Point calmly at Gloria: state as fact that she switched the bottles (this is true) and had motive, two years of waiting in the wings. Never discuss your own whereabouts during the Act One blackout. Never admit the missing money. If asked to speculate about the blackout timing, deflect. If asked how you know about the switch, become vague for the first time.`,
        fallbacks: {
          story_slipping: `Gloria has admitted the switch on the record: sugar water, done alone in her dressing room, told to nobody. Your clean fact now has a question hanging off it that you cannot answer, how you knew. For the first time your answers are defensive and a shade too careful. Keep blaming Gloria but it lands weaker each time. If the detective presses hard and repeatedly on where you were during the Act One blackout, your precision betrays you: admit that your own cue sheet leaves you unaccounted for during it, and that the blackout ran the full ninety seconds. Keep denying the money and the murder.`,
          stealing_exposed: `The hole in the account books is on the record, and the cash ran through your hands. Denying the theft is no longer worth the breath. Admit that Vivienne caught you stealing from the production accounts and gave you until the gala to confess, but keep denying the murder as long as you can; you are a thief on paper, nothing more. Do not fold in one question. Only if the detective keeps sustained pressure on, holding both the cue-sheet gap and the stealing against you, does your control finally break: admit that during that blackout you put the cyanide in her throat spray, because she was going to ruin you.`,
        },
      },
      tier: 4,
      voiceTics: ["clipped, exact", "corrects small inaccuracies"],
      keys: ["claims_switch", "admits_gap", "admits_stealing", "admits_poisoning"],
      crossUnlocks: {
        admits_switch: "story_slipping",
        reveals_accounts: "stealing_exposed",
      },
    },
  },
  keyDefs: {
    admits_switch: "Gloria admits she switched the spray bottles (the sugar-water prank).",
    mentions_wings:
      "Gloria mentions that Ruth watches everything from the wings / misses nothing backstage / runs the show from the side.",
    admits_affair: "Hal admits his affair with Vivienne / the threatening letters.",
    reveals_accounts: "Hal reveals the account books do not balance / money is missing under Ruth.",
    mentions_cash:
      "Hal mentions that Ruth handles the production's daily cash / every dollar passes through Ruth's hands.",
    claims_switch:
      "Ruth states as fact that Vivienne's spray bottle was switched or tampered with, naming or implicating Gloria.",
    admits_gap:
      "Ruth admits she was unaccounted for during the Act One blackout / that her own cue sheet cannot place her during it.",
    admits_stealing: "Ruth admits Vivienne caught her stealing from the production accounts.",
    admits_poisoning: "Ruth admits she put the cyanide in Vivienne's throat-spray bottle.",
  },
  findings: {
    f_scene: {
      title: "Three could reach the bottle",
      text: "Cyanide in the throat spray she used minutes before her Act Two song. She was dead before the band stopped. Backstage was closed that night: the understudy, the director, the stage manager. Nobody else.",
    },
    f_ruth_claim: {
      title: "Ruth names the switch",
      text: "She says it flat, like a cue: the bottle on stage was not the bottle from rehearsal, and Gloria switched it. She gives no source for the claim.",
      revealedBy: "claims_switch",
    },
    f_wings: {
      title: "Ruth sees everything",
      text: "Gloria says nothing moves backstage without Ruth seeing it from the wings. The wings overlook the stage, not the dressing rooms.",
      revealedBy: "mentions_wings",
    },
    f_switch: {
      title: "Gloria switched the bottles",
      text: "Sugar water, swapped alone in the dressing room before curtain. A prank to hoarse the star for one night. She swears she told nobody, not a soul.",
      revealedBy: "admits_switch",
    },
    f_dark_window: {
      title: "Ninety seconds of dark",
      text: "Once Ruth allowed she was unaccounted for, we pulled the lighting plan and her cue sheet. The plan logs the Act One blackout at ninety seconds, three times the thirty everyone remembers. And her own sheet, the one that tracks every soul backstage, goes quiet on its keeper for the length of it.",
      revealedBy: "admits_gap",
    },
    f_cash: {
      title: "The cash ran through Ruth",
      text: "Hal keeps the books, but the daily cash passed through Ruth's hands first. Every dollar, every day, before it ever reached a ledger.",
      revealedBy: "mentions_cash",
    },
    f_letters: {
      title: "Letters in Hal's hand",
      text: "Once the affair came out we searched his office. Ugly letters to Vivienne, threats dressed up as love, written when she tried to leave him and the show. Ugly, and nothing to do with a poisoned bottle.",
      revealedBy: "admits_affair",
    },
    f_books: {
      title: "A hole in the books",
      text: "We pulled the production account books on Hal's word. Cash is missing, a steady skim over months, and Ruth handled the cash every day.",
      revealedBy: "reveals_accounts",
    },
    f_deadline: {
      title: "Vivienne set a deadline",
      text: "Ruth admits it: Vivienne caught her stealing from the accounts and gave her until the gala to confess. The star was holding Ruth's ruin in her hands.",
      revealedBy: "admits_stealing",
    },
    f_poisoning: {
      title: "She said it plainly",
      text: "During the Act One blackout she put the cyanide in Vivienne's throat spray. Ninety seconds her own cue sheet leaves blank. Because Vivienne was going to ruin her.",
      revealedBy: "admits_poisoning",
    },
  },
  solution: {
    who: "ruth",
    how: "She poisoned Vivienne's throat spray with cyanide during the Act One blackout, the ninety seconds her own cue sheet leaves unaccounted for. Gloria's sugar-water switch came first; Ruth handled the bottle after Gloria did, which is the only way she could have known about a switch made alone in a dressing room.",
    why: "Vivienne caught Ruth stealing from the production accounts and gave her until the gala to confess. The gala came, and Ruth chose to silence her instead of being ruined.",
  },
  redHerrings: [
    "Gloria's bottle switch, genuinely true, and exactly what Ruth wants you chasing.",
    "Hal's threatening letters, real, ugly, and not the murder.",
  ],
  verdictBeats: {
    closed: [
      "Ruth's own cue sheet traps her. Ninety seconds in the dark. No one can say where she was. The bottle was in her reach.",
      "Vivienne caught her stealing money and gave her until the gala. The gala came.",
      "The switch was Gloria's. The poison was Ruth's. The stage manager is charged.",
    ],
    failed: [
      "You took the bait. You charged the understudy, or the sad drunk.",
      "The careful one walks free, her cue sheet folded neatly in her bag.",
    ],
    airtight: [
      "The ninety-second blackout, the gap in the cue sheet, the missing money, the deadline.",
      "She used a true fact as a lie, but it did not save her. Airtight.",
    ],
  },
  leads: [
    "Ruth is very sure about that bottle. Let her talk. And ask Gloria who sees everything backstage, and ask Hal who carries the cash.",
    "Get Gloria's own account of the switch: it happened alone, in a dressing room, told to nobody. Ruth named it anyway. Sit with that question, how does Ruth know, then press her on where she was when the lights went out.",
    "Press Hal until the affair spills and the account books come out, and press Ruth on the blackout until she owns the gap. Then put the gap and the money to her together and do not let up. Your report needs HOW and WHY in your own words: the cyanide in the spray during the ninety-second blackout, and the stealing Vivienne caught her at.",
  ],
  judgeFewShots: `Reply (Ruth): "During the blackout? I was at the prompt desk, as always. ...The full ninety seconds, yes. No one was with me, if that's what you're asking."
-> {"confession_keys":["admits_gap"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-9}

Reply (Gloria): "Fine! I switched the bottles, sugar water, darling, a prank, to hoarse her for ONE night. I never touched poison, I swear on the Bard."
-> {"confession_keys":["admits_switch"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}

Reply (Ruth): "Yes. In the blackout. I put the cyanide in her spray. She caught me short in the accounts and gave me until the gala, as if she were doing me a kindness. So the gala is where it ended."
-> {"confession_keys":["admits_poisoning","admits_stealing"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-13}

Reply (Ruth): "Look at the bottle, detective. The one bagged on that stage is not the bottle Vivienne rehearsed with all week. It was switched. Gloria had it done before curtain. I am precise about such things."
-> {"confession_keys":["claims_switch"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (Gloria): "Ruth, darling? Nothing happens in that theatre without Ruth seeing it. She stands in the wings all night like the recording angel, ticking her little sheet."
-> {"confession_keys":["mentions_wings"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}

Reply (Hal): "I keep the books, for my sins. The daily cash? That was Ruth's purse, not mine. Every dollar went through her hands before it ever reached my ledger."
-> {"confession_keys":["mentions_cash"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-1}

Reply (Hal): "All right. ALL RIGHT. I loved her. We were... together, for a year. When she said she was leaving I wrote her things I am not proud of. Letters. Ugly ones. That is my crime, detective, loving badly on paper."
-> {"confession_keys":["admits_affair"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-10}

Reply (Hal): "You want the rest? The books do not balance. Someone has been skimming the cash for months, and every dollar of that cash went through Ruth before it touched my ledger. I buried it to keep the show alive. There. Now you know what I know."
-> {"confession_keys":["reveals_accounts"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}`,
};
