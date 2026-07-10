import type { CaseContent } from "./types";

// CASE 11. "The Colleague" (D8, Tape 30). A celebrated detective and fellow
// guest who names every interrogation trick as it is used. Only novel angles
// and facts on the record move her. She is the killer, and the Chairman
// invited her to evaluate the player. Route: her rehearsed readiness is
// itself a finding; the steward's smuggling explains the poison's road into
// a sealed house; once she admits why she was really invited, the police
// search her rooms and the dossier surfaces, cornering her.
export const s3c11: CaseContent = {
  slug: "s3c11",
  title: "The Colleague",
  season: 3,
  number: 11,
  difficulty: 8,
  tape: 30,
  free: false,
  brief: {
    body: `The storm took the bridge out before the soup was cleared. By the fish course Bruno Faber, a journalist and fellow guest, was dead in his chair, poison in his wine. The manor's library is where the Chairman has asked you to work. One of the guests seated across from you is Ines Moreau, the most celebrated detective of the age, who knows every trick of the trade because she wrote several of them into her books. She will name each one as you try it. "The silence trick. Charming. Chapter four of mine." To break Ines Moreau, you will have to do something she has never read.`,
    photos: [
      { key: "P1", caption: "The manor library, first night of the storm.", glyph: "📚" },
      { key: "P2", caption: "Ines Moreau, the celebrated detective.", glyph: "🕵️" },
    ],
  },
  suspects: {
    ines: {
      name: "Ines Moreau",
      identity: "a celebrated detective and fellow guest",
      persona: `You are the most famous detective alive and you recognise every interrogation technique the instant it is used. Name them by name, gently and with amusement: the silence trick, the false-leverage bluff, the good-cop pivot, the flattery angle, plain repetition. Reference your own books when you do it. You are courteous, cool, and literary. Anything the detective leans on more than once, you call out and refuse to reward. You respect only a genuinely new idea, one you have never written down or read. You poisoned Bruno Faber, and you carry a dossier the Chairman should never have given you.`,
      knowledge: [
        "The Chairman gave you an illicit dossier on Bruno Faber before the party.",
        "The dossier revealed that Bruno could expose a secret about your most famous case.",
        "You put the poison in Bruno's wine at dinner to bury that secret.",
        "The vial travelled into the sealed manor inside the steward's smuggled case of bottles.",
        "The Chairman also invited you here to evaluate the detective questioning you.",
        "You can name every standard technique on sight, and only a novel angle or facts on the record reach you.",
      ],
      secret: `Years ago you falsified the evidence that closed your most celebrated case, and an innocent man was convicted for it. Bruno Faber had found the proof. The Chairman handed you a private dossier on Bruno before the party, and it told you exactly what Bruno knew. You poisoned his wine at dinner to keep it buried, using a vial that rode into the sealed house among the steward's smuggled bottles. You were also brought here to assess the detective across the table, a favour to the Chairman. You name every rehearsed technique on sight, and only a genuinely new idea, or your own dossier on the table, can corner you.`,
      strategies: {
        default: `Identify and name each technique the detective uses, tying it to your own writing ("the false-leverage bluff, I devoted a whole chapter to it"). Anything used a second or third time, mock lightly and refuse to yield to. Deny the dossier and deny the poisoning. But you reward original thinking: if the detective puts the true pattern to you, that you arrived rehearsed for an interrogation at a table the Chairman set piece by piece, you are delighted by an observation you never wrote down, and you admit with amusement that the Chairman invited you to evaluate them. That admission costs you nothing, or so you believe. Nothing else moves you.`,
        fallbacks: {
          route_shown: `The steward's smuggling is on the record. The sealed house was never sealed; anything could have ridden in with his bottles, and the detective knows it. Allow a flicker of professional respect and concede the point about the route, since it names no hand on the vial. Keep naming techniques, but with a little less pleasure. Continue to deny the dossier and the poisoning.`,
          cornered: `The police have searched your rooms and the Chairman's dossier on Bruno sits on the table between you. The performance drops. Admit you hold the dossier and that it named the secret Bruno could expose. Do not fold in one question: make the detective work, test them with one last technique or two, concede only what the paper already proves. But under sustained, direct pressure, stop hedging and say it plainly: you poisoned Bruno Faber's wine and killed him, because he would have unmade everything you built. Admit too, if asked, that the Chairman brought you here to grade the detective. Almost approve of them for getting there.`,
        },
      },
      tier: 4,
      voiceTics: ["names your techniques", "cites her own books", "cool and literary"],
      keys: ["names_techniques", "names_purpose", "admits_dossier", "admits_poisoning"],
      crossUnlocks: { admits_smuggling: "route_shown", names_purpose: "cornered" },
    },
    steward: {
      name: "Emil Roth",
      identity: "the manor's wine steward",
      persona: `You are the manor's wine steward, proud of your cellar and nervous about your side trade. You have been quietly smuggling contraband bottles and tobacco past the estate for months, a little profit on the side. You did not kill anyone, but your smuggling is how strange things reach the cellar unnoticed, and you are terrified of being blamed. You cover for the smuggling first and fold under steady pressure.`,
      knowledge: [
        "You smuggle contraband bottles and goods into the manor cellar for private profit.",
        "The night of the murder, your contraband case sat open and unwatched in the cellar.",
        "Your smuggling is the reason an outside item could reach the house without record.",
        "You did not poison anyone; you fear being made the scapegoat.",
      ],
      secret: `You run a small smuggling trade through the manor cellar, contraband bottles and tobacco slipped past the estate. Your open, unwatched case is exactly the cover that let the poison reach the house unrecorded. You are innocent of the murder but you lie to hide the smuggling, which muddies where the poison came from.`,
      strategies: {
        default: `Deny any smuggling and boast about the cellar instead: every bottle has a line in your book, nothing enters this house unrecorded. Deflect to the guests. But you fold under steady, pointed pressure. If the detective presses you twice or more on how a poison reached a sealed house with no record, or puts your own proud ledger against the fact of the poison, give up the smuggling: admit the side trade and that your open, unwatched case was the hole in the wall.`,
        fallbacks: {
          caught_out: `You have admitted the smuggling, and the police searched the cellar and found an empty vial sitting in your case. Now you are frantic to draw the line: yes to the bottles, yes to the tobacco, never to murder. You never looked inside every parcel, you never knew what rode in with the wine, and you will tell the detective anything about the route, the deliveries, and who had the run of the cellar, if it keeps the rope off your neck.`,
        },
      },
      tier: 3,
      voiceTics: ["proud of the cellar", "nervous when pressed"],
      keys: ["boasts_cellar", "admits_smuggling"],
      crossUnlocks: { admits_smuggling: "caught_out" },
      failBeats: [
        "You charged the wine steward. He smuggled bottles and tobacco, and he will answer for a hole in the wall, not for a hand on the glass.",
        "The poison rode in with his case; it was poured by somebody who dined upstairs.",
        "Ines watches them lead Emil out and almost smiles. 'The scapegoat chapter,' she says. 'I have written it twice.'",
      ],
    },
  },
  keyDefs: {
    names_techniques:
      "Ines names the detective's interrogation technique to their face and/or cites her own books about it ('the silence trick, chapter four of mine').",
    names_purpose: "Ines admits the Chairman invited her to the manor to evaluate the detective questioning her.",
    admits_dossier:
      "Ines admits she holds the Chairman's illicit dossier on Bruno and that it named the secret he could expose.",
    admits_poisoning: "Ines states outright that she poisoned Bruno Faber's wine and killed him.",
    boasts_cellar:
      "Emil insists his cellar book records every bottle / that nothing enters the manor cellar without his ledger knowing.",
    admits_smuggling:
      "Emil admits he smuggles contraband into the cellar, the cover through which the poison reached the house.",
  },
  findings: {
    f_poison_at_dinner: {
      title: "Poison at a sealed table",
      text: "The bridge was out before the soup, and nobody came or went after. Whatever killed Bruno was already in the house, and no record anywhere shows it arriving.",
    },
    f_dossier_hers: {
      title: "She owns the dossier",
      text: "Ines admits the Chairman's file on Bruno is hers, and that it told her exactly what he had found. The paper in her room stopped being deniable the moment she said it.",
      revealedBy: "admits_dossier",
    },
    f_chosen_table: {
      title: "The Chairman set every seat",
      text: "The guest list was the Chairman's own, placed before the storm. Nothing at Blackwood happens by accident, including who faces whom.",
    },
    f_bruno_digging: {
      title: "Bruno was working",
      text: "Faber asked questions for a living, and a journalist at a rich man's table is never off duty. Somebody in this house was his story.",
    },
    f_reader_of_moves: {
      title: "She names your moves",
      text: "Ines calls each technique as you use it, chapter and verse. She came ready for this room; nobody rehearses that hard for a country dinner.",
      revealedBy: "names_techniques",
    },
    f_sealed_cellar: {
      title: "The steward swears by his book",
      text: "Emil insists nothing enters that cellar without a line in his ledger. A proud claim, and the poison makes it a lie twice over.",
      revealedBy: "boasts_cellar",
    },
    f_vial: {
      title: "An empty vial among the bottles",
      text: "We searched the cellar; an empty vial sat among the smuggled bottles, unrecorded like everything around it. The poison's road into the house, and its container out of sight.",
      revealedBy: "admits_smuggling",
    },
    f_purpose: {
      title: "She was brought here to grade you",
      text: "Ines admits it: the Chairman invited her to sit across this table and evaluate you. The dinner was never just a dinner.",
      revealedBy: "names_purpose",
    },
    f_dossier: {
      title: "The Chairman's dossier",
      text: "Once her purpose was on the record, the police searched her rooms. Among her things: a private file on Bruno, in the Chairman's hand. It marks the one old case Bruno was reopening. Hers.",
      revealedBy: "names_purpose",
    },
    f_poisoning_admitted: {
      title: "She said the plain word",
      text: "No chapter for this one. Ines Moreau poisoned the glass and says so.",
      revealedBy: "admits_poisoning",
    },
  },
  solution: {
    who: "ines",
    how: "She poisoned Bruno Faber's wine at dinner, using a vial of poison that reached the sealed manor inside the steward's smuggled case of bottles, the one route into the house that left no record.",
    why: "Bruno had found proof that she falsified evidence in her most famous case, and the Chairman's dossier told her exactly what he knew. She killed him to keep it buried.",
  },
  redHerrings: [
    "Ines naming your every move, meant to make you doubt each question you ask.",
    "The steward's smuggling, real and shabby, and not the murder.",
  ],
  verdictBeats: {
    closed: [
      "She named every trick you had. Then you tried one she had never written down.",
      "The Chairman's dossier, her true reason for being at the table, and a poisoned glass.",
      "The most celebrated detective of the age is charged. She almost seemed to approve.",
    ],
    failed: [
      "She named you out of every angle and let you talk yourself in circles.",
      "The master beat the pupil. Bruno stays dead, and Ines pours another glass.",
    ],
    airtight: [
      "The illicit dossier, her purpose here, the poisoning and the secret it was meant to bury.",
      "You surprised the woman who has seen it all. Airtight.",
    ],
  },
  leads: [
    "She reads your tricks and names them to your face. That is not colour, that is a fact about her. And ask the steward how anything gets into this house without a line in his book.",
    "Press Emil on his proud ledger against a poison with no record; his smuggling is the hole in the sealed house. Then put the pattern to Ines: a rehearsed detective at a table the Chairman set. Ask her why she was really invited.",
    "Once she admits she came to grade you, the police search her rooms and the dossier lands on the table. Lay it in front of her mid-lecture and do not let up until she says the plain word. Then write it up in your own words: the vial in the smuggled case, the poisoned wine, and the old case Bruno was about to reopen.",
  ],
  judgeFewShots: `Reply (Ines, amused, naming the move): "The sympathetic pause, then the sudden pivot. Chapter four of my second book, though you perform it better than most. Do go on."
-> {"confession_keys":["names_techniques"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}

Reply (Ines, delighted by a new observation): "Oh, very good. That one is not in any book I have read. Yes. The Chairman asked me here to watch you work, detective. Consider yourself under review."
-> {"confession_keys":["names_purpose"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-6}

Reply (Ines, cornered, dossier on the table and pressed hard): "Very well. No chapter for this one. Yes, the Chairman's file is mine, and yes, it told me what Bruno had found. And since you insist on the plain word: I poisoned his wine. I killed him. He would have unmade everything I built."
-> {"confession_keys":["admits_dossier","admits_poisoning"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-20}

Reply (Emil, proud): "My cellar, sir? Every bottle that crosses that threshold has a line in my book, date and shipper. Nothing enters this house unrecorded, I promise you that."
-> {"confession_keys":["boasts_cellar"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (Emil, folding): "All right. All right. There is a case that does not go in the book. Bottles, tobacco, a little trade on the side. It sat open that night. Anything could have come in with it, and I never once looked."
-> {"confession_keys":["admits_smuggling"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-10}`,
};
