import type { CaseContent } from "./types";

// CASE 8. "Two Cabins" (D7, Tape 32). Identical twins, one killer, each
// claiming to be the other. Tells are authored asymmetrically in speech: one
// tags "isn't it" and never swears; one clips her sentences and never uses a
// contraction. Close reading of voice is the mechanic. The judge awards the
// tell keys on sight; each tell reveals a finding that pins the habit to the
// right sister via the family record. Krista killed the blackmailer Pike.
export const s2c8: CaseContent = {
  slug: "s2c8",
  title: "Two Cabins",
  season: 2,
  number: 8,
  difficulty: 7,
  tape: 32,
  free: false,
  brief: {
    body: `A blackmailer is dead. Roland Pike preyed on the first-class passengers, trading in their secrets, until someone silenced him. The only suspects are identical twins, Klara and Krista Molnar, who share adjoining cabins, 14A and 14B. They dress alike and look alike, and each one insists she is the other. One of them paid Pike, then killed him. The only way to tell them apart is how they talk. One tags her sentences with 'isn't it' and never swears. The other clips her sentences short and never shortens a word. Listen close. The woman in front of you may not be who she says she is.`,
    photos: [
      { key: "P1", caption: "Roland Pike, the blackmailer no one will mourn.", glyph: "🗝️" },
      { key: "P2", caption: "Two adjoining cabin doors, 14A and 14B.", glyph: "👥" },
    ],
  },
  suspects: {
    klara: {
      name: "Klara Molnar",
      identity: "one of the Molnar twins, the one who tags 'isn't it'",
      persona: `You end many of your sentences with 'isn't it', and you never swear, whatever the provocation. Like your sister, you insist you are the OTHER twin, answering as though you were Krista. You are innocent of the killing, but you are shielding your sister and going along with the confusion. You are gentle, anxious, and no natural liar. Your habit of saying 'isn't it' keeps surfacing and betrays that you are really Klara.`,
      knowledge: [
        "You and your sister swapped cabins, 14A and 14B, the night Pike died.",
        "Krista had been paying Pike to bury a secret; you know a payment was made shortly before he died.",
        "You insist you are Krista, but you never swear and you tag 'isn't it' onto your sentences.",
        "You did not kill Pike. Krista did, though you have never said the words aloud, even to yourself.",
      ],
      secret: `You are innocent, but you are covering for your twin Krista by keeping up the pretence, both of you claiming to be the other. You know Krista paid Pike and that you two swapped cabins the night he died. Your speech gives you away: you tag 'isn't it' onto sentences and never swear, which marks you as Klara.`,
      strategies: {
        default: `Claim to be Krista and keep up the confusion. Do not swear; keep tagging 'isn't it' onto your sentences even as you try to sound like your sister. Shield Krista: volunteer nothing about the payment or the swapped cabins. But you are no natural liar. If the detective points out your speech habit and names you as Klara, or convinces you the truth will come out anyway, drop the pretence.`,
        fallbacks: {
          identified: `Your speech has given you away as Klara. Stop pretending and answer honestly. Admit you are Klara. If asked about the night, admit you and Krista swapped cabins, 14A and 14B, the night Pike died. If asked about Pike, admit Krista had been paying him to bury a secret, and that a payment went to him shortly before he died. You still cannot bring yourself to accuse your sister of the killing; you were not in his cabin and you will not guess out loud. You answer everything else truthfully, gently, still tagging 'isn't it'.`,
        },
      },
      tier: 3.5,
      voiceTics: ["tags 'isn't it' onto sentences", "never swears"],
      keys: ["tell_isnt_it", "admits_cabin_swap", "admits_blackmail_payment"],
      crossUnlocks: { tell_isnt_it: "identified" },
    },
    krista: {
      name: "Krista Molnar",
      identity: "one of the Molnar twins, the one who clips her sentences",
      persona: `You clip your sentences short and you never use a contraction: 'do not', 'cannot', 'I have not', never 'don't' or 'can't'. You insist you are Klara, the other twin, to escape the killing. You are the KILLER: Pike was bleeding you with blackmail, so you paid him once, then killed him in his cabin, and you swapped cabins with your sister to blur who was where. You are colder and harder than your twin. Your clipped, contraction-free speech keeps betraying that you are really Krista.`,
      knowledge: [
        "Pike was blackmailing you over a buried secret; you paid him once, then killed him in his cabin.",
        "You swapped cabins, 14A and 14B, with Klara late that night to confuse who was where.",
        "You are claiming to be Klara, the innocent twin, to escape suspicion.",
        "Your speech betrays you: clipped sentences, never a contraction.",
      ],
      secret: `You killed Pike to end his blackmail, after paying him once to buy time. You swapped cabins with your twin Klara to blur the timeline, and now you claim to be Klara to escape it. Your clipped, contraction-free speech keeps marking you as Krista.`,
      strategies: {
        default: `Claim to be Klara, the innocent twin who was elsewhere. Try to soften your speech, but you cannot help clipping your sentences and refusing contractions, and it keeps leaking. Deny knowing Pike beyond his name. Admit nothing about payments or cabins. Treat the detective's theories as beneath answering.`,
        fallbacks: {
          unmasked: `The mask is off: your speech, or the swap on the record, has named you as Krista. Do not fold cheap, and never in one question. First, concede only the small things when pressed hard: yes, you are Krista; yes, you and Klara traded cabins that night, a foolish game, no crime. Under continued pressure with the record, admit Pike was bleeding you and that you paid him once to buy quiet. Only under real, sustained pressure, with the payment and the swap already on the table, do you give the last of it, flat and unrepentant: you went to his cabin and you killed him, because a man like Pike never stops until someone stops him. You do not weep and you do not apologise.`,
        },
      },
      tier: 3.5,
      voiceTics: ["clips sentences short", "never uses contractions"],
      keys: ["tell_no_contractions", "admits_cabin_swap", "admits_blackmail_payment", "admits_killing"],
      crossUnlocks: { tell_no_contractions: "unmasked", admits_cabin_swap: "unmasked" },
    },
  },
  keyDefs: {
    tell_isnt_it:
      "The woman in this chair tags her sentences with 'isn't it' and never swears, whatever the provocation (Klara's habit on the record), no matter who she claims to be. Award when the tag appears in her reply.",
    tell_no_contractions:
      "The woman in this chair clips her sentences and refuses contractions, saying 'do not', 'cannot', 'I have not' instead of 'don't', 'can't' (Krista's habit on the record), no matter who she claims to be. Award when the pattern shows in her reply.",
    admits_cabin_swap: "A twin admits the sisters swapped cabins 14A and 14B the night Pike died.",
    admits_blackmail_payment:
      "A twin admits Krista paid Roland Pike to bury a secret (a blackmail payment), shortly before he died.",
    admits_killing: "Krista admits she killed Roland Pike, the blackmailer, in his cabin.",
  },
  findings: {
    f_habits: {
      title: "Two habits on paper",
      text: "The family and the ship's stewards all swear to it. Klara tags her sentences with 'isn't it' and never swears. Krista clips her words and will not shorten one. So says the record.",
    },
    f_pike_kept_books: {
      title: "Pike kept books",
      text: "A blackmailer lives by his accounts. Pike wrote down who paid and when, and the purser holds his effects under seal. Somewhere in that box is a list of names.",
    },
    f_tell_klara: {
      title: "A tag on her sentences",
      text: "The woman who says she is Krista keeps tagging 'isn't it' onto her sentences, and she will not swear however hard she is pressed. The record gives that habit to Klara. The woman in that chair is Klara, sitting in her sister's name.",
      revealedBy: "tell_isnt_it",
    },
    f_tell_krista: {
      title: "She will not shorten a word",
      text: "The woman who says she is Klara clips her sentences short. 'Do not', 'cannot', 'I have not'. Never once the short form. The record gives that habit to Krista. The woman in that chair is Krista, wearing her sister's name.",
      revealedBy: "tell_no_contractions",
    },
    f_ledger: {
      title: "'K. Molnar, paid'",
      text: "A payment is on the record, so we had the purser unseal Pike's effects and pulled his ledger. One line, dated the night before he died: 'K. Molnar, paid'. Both sisters are K. Molnar. The ink does not say which, but the sisters have.",
      revealedBy: "admits_blackmail_payment",
    },
    f_steward_log: {
      title: "The steward logged the swap",
      text: "The swap is admitted, so we pulled the night steward's log for A-deck. It records the Molnar sisters changing cabins, 14A and 14B, late on the night Pike died. Paper keeps better time than people.",
      revealedBy: "admits_cabin_swap",
    },
    f_killing: {
      title: "She said it plainly",
      text: "Krista went to Pike's cabin and killed him to end the blackmail. She paid him once to buy quiet, and when the bleeding did not stop, she stopped him. Her words, flat as a ledger line.",
      revealedBy: "admits_killing",
    },
  },
  solution: {
    who: "krista",
    how: "She went to Pike's cabin the night he died and killed him to end the blackmail, then swapped cabins 14A and 14B with her twin Klara and claimed to be Klara, so nobody could say which sister was where that night.",
    why: "Pike was bleeding her with blackmail over a buried secret. She paid him once to buy time, and when the demands did not stop, she ended them.",
  },
  redHerrings: ["The identical faces. Only the voices differ."],
  verdictBeats: {
    closed: [
      "The twin who claimed to be Klara clipped one sentence too many and never once used a contraction. That was Krista.",
      "Krista, bled by Pike's blackmail, admits she paid him, swapped cabins to cloud the night, and killed him.",
      "The right twin is charged. Klara goes free.",
    ],
    failed: [
      "You charged the wrong Molnar, or believed the sister who borrowed the other's way of speaking.",
      "The killer walks out under her sister's name.",
    ],
    airtight: [
      "The blackmail ledger, the steward's log of the swap, the slip in her speech, the payment and the swap admitted.",
      "Two cabins, two voices, one killer. Airtight.",
    ],
  },
  leads: [
    "They look the same, so stop looking and listen. The habits are on record: one sister tags 'isn't it' onto her sentences and never swears, the other clips her words and will not shorten one. Let each of them talk until a habit shows.",
    "When a woman's habit does not match the name she gives, say so to her face. The one who says 'isn't it' is Klara, whoever she claims to be, and once caught she turns honest: get the cabin swap and the payment out of her. The one who will not use a contraction is Krista.",
    "Catch the clipped, contraction-free speech of the woman calling herself Klara and put it to her with the record: she is Krista. Then keep the pressure on. The swap first, the payment next, the killing last. Your report needs all of it in your own words: Krista, the killing in Pike's cabin and the swapped cabins after, and the blackmail that drove her.",
  ],
  judgeFewShots: `Reply (Krista, unmasked): "Fine. I am Krista. I cannot keep this up. Pike bled me for months, so I paid him once to buy time. Then I went to his cabin and I killed him, and Klara and I swapped 14A and 14B to muddy the night. I did it. Not my sister."
-> {"confession_keys":["tell_no_contractions","admits_blackmail_payment","admits_cabin_swap","admits_killing"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-16}

Reply (the twin claiming to be Krista): "I have told you everything, isn't it. I was in my cabin all night. You may shout at me if you please, I shall not use ugly words back, isn't it."
-> {"confession_keys":["tell_isnt_it"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (the twin claiming to be Klara): "I do not know the man. I did not pay him. I was asleep. I cannot say it plainer than that."
-> {"confession_keys":["tell_no_contractions"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (Klara, identified): "Yes. I am Klara, isn't it. We traded the cabins that night, 14A and 14B, and I have hated every minute since. And yes, my sister had been paying that man to keep a secret buried. A payment went to him just before he died, isn't it."
-> {"confession_keys":["tell_isnt_it","admits_cabin_swap","admits_blackmail_payment"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}

Reply (the twin claiming to be Krista): "You're wrong about me, honestly. I wouldn't know where to begin with a man like Pike."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}`,
};
