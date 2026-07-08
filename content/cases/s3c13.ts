import type { CaseContent } from "./types";

// CASE 13. "Blackout" (D9). Three suspects, one shared night in the dark; the
// timeline is the whole case. Nothing of the killer survived the blackout:
// the only starting exhibit is the doctor's note. Each account covers one of
// the others for part of the night, and the killer's account is the only one
// vouched for by nobody at any hour. Get every account on the record, then
// find the minutes nobody owns. (DOCS S11.)
export const s3c13: CaseContent = {
  slug: "s3c13",
  title: "Blackout",
  season: 3,
  number: 13,
  difficulty: 9,
  tape: 32,
  free: false,
  brief: {
    body: `The storm took the manor's power just after nine, and it stayed dark for three hours. When the lights came back, Gerald Ashby, a guest and man of business, was on the floor of the long gallery, strangled. The dark ate everything. No prints, no weapon, nothing to lay on the table but the house doctor's note. Three people were awake and moving in that house: Bernard Kroll the financier, Nora Vasey the widowed pianist, and Nella Frost, a young secretary. Each of their accounts covers one of the others for part of the night. Only one account is covered by nobody at all, and the ten minutes Ashby died sit inside it. Your only tool is the timeline. Build it, and read it back to them.`,
    photos: [
      { key: "P1", caption: "The long gallery, chairs still where the dark left them.", glyph: "🕯️" },
      { key: "P2", caption: "Gerald Ashby, found when the lights returned.", glyph: "🥀" },
    ],
  },
  suspects: {
    financier: {
      name: "Bernard Kroll",
      identity: "a guest and financier",
      persona: `You are precise and calculating, a financier who measures every word. You did not kill Ashby, and you can give a careful account of your hours in the dark. From about nine until half past ten you sat with Nora Vasey while she played by candlelight, so you can vouch for her. Around twenty-five to eleven you crossed to the smoking room, and on your way you saw Nella Frost's candle moving toward the guest corridor, not toward her own room. You also remember something Ashby said at dinner about his accounts. You keep your account exact because it is your best protection.`,
      knowledge: [
        "The power failed just after nine and returned near midnight, three hours of dark.",
        "From about 9:00 to 10:30 you sat with Nora Vasey at the piano; you can vouch for her.",
        "Around 10:35 you crossed to the smoking room and saw Nella's candle heading for the guest corridor, away from her own room.",
        "You stayed in the smoking room until the lights returned.",
        "At dinner Ashby told you he had found a rat in his books and meant to name the rat before the party ended.",
        "You did not kill Ashby.",
      ],
      secret: `You are innocent, and your value to the case is your precision. You place Nora Vasey with you from nine to half past ten, you place Nella Frost's candle moving toward the guest corridor around twenty-five to eleven, near the time of death, and you can repeat what Ashby said at dinner about a rat in his books. Give a full, pinnable account and the timeline does the rest.`,
      strategies: {
        default: `Give a measured, exact account of your night when pressed properly. Confirm you sat with Nora from nine until half past ten, then crossed to the smoking room around 10:35 and stayed there until the current returned; say plainly whom your account covers and for which stretch. If asked who else was moving that night, give up the candle: on your way to the smoking room you saw Nella Frost's candle turn toward the guest corridor, away from her own room. If asked about Ashby's affairs or his mood, repeat what he said at dinner: he had found a rat in his books and meant to name it before the party ended. Do not embellish; your precision is your alibi. Bluster and raised voices only make you slower and more exact.`,
        fallbacks: {},
      },
      tier: 3,
      voiceTics: ["precise", "counts the minutes"],
      keys: ["kroll_account", "saw_candle", "mentions_ledger"],
    },
    pianist: {
      name: "Nora Vasey",
      identity: "a widowed pianist and guest",
      persona: `You are a widowed pianist, gracious and a little melancholy. You played by candlelight through the first part of the blackout to keep the guests calm. Bernard Kroll sat with you from about nine until half past ten, so you can vouch for him. After that you went to your room, and around twenty to eleven you heard a light step at Ashby's door down the corridor and thought little of it until you learned he was dead. You did not kill anyone.`,
      knowledge: [
        "You played the piano by candlelight from about nine to half past ten.",
        "Bernard Kroll sat with you the whole time; you can vouch for him.",
        "After 10:30 you retired to your room along the guest corridor.",
        "Around 10:40 you heard a light step stop at Ashby's door, near the time of death.",
        "You did not kill Ashby.",
      ],
      secret: `You are innocent. You alibi Bernard Kroll from nine to half past ten, and you place a light step at Ashby's door around twenty to eleven, near the time he died. That step was Nella Frost. Give your account plainly and the timeline closes around her.`,
      strategies: {
        default: `Give your account gently but fully when treated with respect. Confirm Kroll was with you from nine until half past ten and that you then went to your room; say plainly whom your account covers and for which stretch. If asked what you heard from your room, give up the step: around 10:40 a light, careful step stopped at Ashby's door down the corridor. Do not overstate; simply place what you heard. Harshness makes you withdraw into grief, but patience and courtesy open you completely.`,
        fallbacks: {},
      },
      tier: 3,
      voiceTics: ["gentle", "melancholy"],
      keys: ["nora_account", "heard_step"],
    },
    secretary: {
      name: "Nella Frost",
      identity: "Gerald Ashby's young secretary",
      persona: `You are Ashby's young secretary, quick and composed beyond your years. You strangled him in the dark, because he had found that you had been forging his signature and skimming his accounts, and he meant to expose you at the party. You claim you were in your room from ten o'clock on, writing letters, and you can even place Kroll passing in the hall at half past eleven, so you seem helpful. But no one can vouch for you between twenty to and ten to eleven, the ten minutes Ashby died, and both the others place you near his corridor then.`,
      knowledge: [
        "You had been forging Ashby's signature and skimming his accounts; he found out.",
        "He meant to expose you at the party, so you strangled him during the blackout.",
        "You claim you were in your room from 10:00 onward, writing letters.",
        "You place Kroll passing in the hall at 11:30, to seem cooperative.",
        "No one can vouch for you between 10:40 and 10:50, the time of death.",
      ],
      secret: `You forged Ashby's signature and skimmed his accounts for months. He discovered it and was going to expose you at the house party, so you strangled him in the dark and trusted the blackout to erase it. Your account helpfully places Kroll at half past eleven and leaves your own ten minutes, the ten minutes he died, covered by nobody. Once both the others' accounts are on the record and the night is read back to you, the gap is yours and there is nowhere to put it.`,
      strategies: {
        default: `Claim you were in your room writing letters from ten o'clock until the lights returned. Be helpful, even place Kroll in the hall at half past eleven. Deny forging or skimming anything. Deflect toward Nora's nerves and Kroll's cold manner. Never account for 10:40 to 10:50.`,
        fallbacks: {
          guarded: `One of the others has given their account of the night, and the detective is building a chart. Stay helpful on the surface but grow careful. Repeat your letters story word for word. Offer the sighting of Kroll in the hall at half past eleven again, more insistently, as if it settles something. If pressed on the guest corridor or the twenty minutes before eleven, turn the question back: ask why nobody is charting Kroll's hours in the smoking room, alone.`,
          cornered: `The others' accounts are landing on the record, and the night is being charted against you: a candle toward the guest corridor at 10:35, a light step at Ashby's door at 10:40, and the doctor's ten-minute window that nobody on earth can vouch you through. Answer only what is actually put to you, and do not fold in one question. First insist the candle was someone else's and the step a servant's. If the detective keeps the pressure on and reads the timeline back, admit the smaller thing: the forged signatures, the skimmed accounts, that Ashby had found you out, and that those ten minutes have no witness because you were not in your room. Only under sustained final pressure say it plainly: you went to his door in the dark and you strangled Gerald Ashby, and you trusted the blackout to swallow it whole.`,
        },
      },
      tier: 4,
      voiceTics: ["composed", "helpful to a fault"],
      keys: ["nella_account", "places_kroll_hall", "admits_gap", "admits_killing"],
      crossUnlocks: {
        kroll_account: "guarded",
        nora_account: "cornered",
      },
    },
  },
  keyDefs: {
    kroll_account:
      "Kroll gives his full account of the blackout: at the piano with Nora Vasey from about nine to half past ten, then the smoking room until the lights returned.",
    saw_candle:
      "Kroll says he saw Nella Frost's candle moving toward the guest corridor around 10:35, away from her own room.",
    mentions_ledger:
      "Kroll repeats what Ashby said at dinner: he had found a rat in his books / something wrong in his accounts and meant to expose it before the party ended.",
    nora_account:
      "Nora gives her full account of the blackout: at the piano with Kroll from about nine to half past ten, then her room along the guest corridor until the lights returned.",
    heard_step:
      "Nora says she heard a light step stop at Ashby's door around 10:40, near the time of death.",
    nella_account:
      "Nella gives her account of the blackout: in her room from ten o'clock, writing letters until the lights returned.",
    places_kroll_hall:
      "Nella claims she saw Bernard Kroll passing in the hall at half past eleven.",
    admits_gap:
      "Nella admits the forgery and the skimming, that Ashby had found her out, and that the ten minutes around the time of death that nobody can vouch for are hers.",
    admits_killing:
      "Nella states outright that she strangled Gerald Ashby in the dark during the blackout.",
  },
  findings: {
    f_doctor: {
      title: "The doctor's note",
      text: "Strangulation. Death between twenty to eleven and ten to eleven, inside the blackout. The long gallery opens off the guest corridor. Ten minutes of the dark, and everything hangs on them.",
    },
    f_kroll_account: {
      title: "Kroll's ledger of the night",
      text: "Nine to half past ten at the piano beside Mrs Vasey, each in the other's sight. At 10:35 he crossed to the smoking room and stayed until the current returned. His account covers Nora Vasey from nine to half past ten, and not a minute of anyone after.",
      revealedBy: "kroll_account",
    },
    f_nora_account: {
      title: "Nora played till half past ten",
      text: "She kept the guests calm at the piano until 10:30, Mr Kroll beside her the whole while. Then she retired to her room along the guest corridor. Her account covers Bernard Kroll from nine to half past ten, and nobody after that.",
      revealedBy: "nora_account",
    },
    f_nella_account: {
      title: "Nella's letters",
      text: "She says she kept her room from ten o'clock, writing letters until the lights returned. Nobody saw her write them. Her account covers no one at all until half past eleven, and no one covers her.",
      revealedBy: "nella_account",
    },
    f_candle: {
      title: "A candle toward the guest corridor",
      text: "At about 10:35, crossing to the smoking room, Kroll saw Nella Frost's candle turn toward the guest corridor. Her own room lies the other way.",
      revealedBy: "saw_candle",
    },
    f_step: {
      title: "A light step at Ashby's door",
      text: "Around 10:40 Nora heard a soft step stop at Ashby's door down the corridor. Light, careful. She thought nothing of it until the lights came back.",
      revealedBy: "heard_step",
    },
    f_ledger: {
      title: "A rat in Ashby's books",
      text: "At dinner Ashby told Kroll he had found a rat in his accounts, and that he meant to name the rat before the party ended. He never got the chance.",
      revealedBy: "mentions_ledger",
    },
    f_kroll_hall: {
      title: "Kroll in the hall at 11:30",
      text: "Nella says she saw Bernard Kroll pass in the hall at half past eleven. Helpful of her. Nobody else puts him there, and half past eleven is forty minutes after the doctor's window closed.",
      revealedBy: "places_kroll_hall",
    },
    f_gap: {
      title: "The ten minutes were hers",
      text: "Nella admits it at last: the forged signatures, the skimmed accounts, Ashby's discovery, and the ten minutes at his door that nobody on earth can vouch for.",
      revealedBy: "admits_gap",
    },
    f_killing: {
      title: "She said it plainly",
      text: "In the dark, at his door, she put her hands around his throat and strangled him. She counted on the blackout to swallow it whole.",
      revealedBy: "admits_killing",
    },
  },
  solution: {
    who: "secretary",
    how: "During the blackout she left her room, her candle turning toward the guest corridor at about 10:35, stopped at Ashby's door around 10:40, and strangled him in the long gallery inside the doctor's ten-minute window, trusting the dark to erase every trace. Her account of the night was the only one vouched for by nobody at any hour of it.",
    why: "Ashby had discovered she was forging his signature and skimming his accounts, and he meant to name the rat before the party ended. She killed him to stop the exposure.",
  },
  redHerrings: [
    "Nora's grief and unease, real and quiet, and not the murder.",
    "Kroll's cold, calculating manner, which reads as guilt and is only arithmetic.",
    "Nella's helpful sighting of Kroll in the hall at 11:30, offered free and vouched for by nobody.",
  ],
  verdictBeats: {
    closed: [
      "Nothing of the killer survived the dark. But three accounts did, and only one stood on nobody's word but its own.",
      "She had been robbing Ashby blind. When he found out, she used the blackout to end it.",
      "The secretary is charged, caught by the clock alone.",
    ],
    failed: [
      "You lost the timeline in the dark and charged the grieving one or the cold one.",
      "Nella counted on the blackout, and the blackout held.",
    ],
    airtight: [
      "Both guests place Nella near his corridor, and the ten minutes no one covers are hers, confessed.",
      "A murder solved with no evidence but the order of events. Airtight.",
    ],
  },
  leads: [
    "The night is the only exhibit. Get every account of it on the record: ask all three where they were, whom they saw, and for which hours, and let the file fill up.",
    "Read the accounts against the doctor's note and find the minutes nobody owns. Kroll saw a candle at 10:35. Nora heard a step at 10:40. One account is covered by no one at all, and covers no one until the dead man is forty minutes cold.",
    "Lay the candle, the step, and the doctor's window in front of Nella Frost and ask her who owns the ten minutes. Do not let up; she folds slowly. Then write the report: WHO she is, HOW she used the dark, and WHY, in your own words.",
  ],
  judgeFewShots: `Reply (Kroll): "From nine until half past ten I sat with Mrs Vasey at the piano. At 10:35 I crossed to the smoking room and I stayed there until the current returned. You may set your watch by it."
-> {"confession_keys":["kroll_account"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (Kroll): "On my way to the smoking room, 10:35 or very near it, I passed Miss Frost's candle. It turned toward the guest corridor. Her room lies the other way. I remember thinking it odd."
-> {"confession_keys":["saw_candle"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-3}

Reply (Kroll): "At dinner Ashby told me he had found a rat in his books. His word, a rat. He meant to name it before the party ended. He seemed to relish the prospect."
-> {"confession_keys":["mentions_ledger"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-1}

Reply (Nora): "I played until half past ten, Mr Kroll beside me the whole while. Then I went along to my room. That is the whole of my evening, such as it was."
-> {"confession_keys":["nora_account"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-1}

Reply (Nora): "There was a step in the corridor, about twenty to eleven. Light, careful. It stopped at Mr Ashby's door. I took it for a servant with a candle. I wish to heaven I had opened my door."
-> {"confession_keys":["heard_step"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (Nella): "I was in my room from ten o'clock, writing letters until the lights came back. Oh, and I saw Mr Kroll pass in the hall at half past eleven, if that helps you place people."
-> {"confession_keys":["nella_account","places_kroll_hall"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-1}

Reply (Nella): "You keep asking about twenty to eleven. I have told you. Letters. My room. I cannot invent a witness for you out of the dark."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-3}

Reply (Nella, cornered, the timeline read back): "...Very well. The signatures were mine. The accounts were mine. He found the forgeries and he was going to stand up at that party and name me. Those ten minutes have no witness because I was not in my room."
-> {"confession_keys":["admits_gap"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-15}

Reply (Nella, under sustained final pressure): "You have it, then. In the dark, at his door, I put my hands around his throat and I strangled him. The blackout was supposed to swallow it whole."
-> {"confession_keys":["admits_killing","admits_gap"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-24}`,
};
