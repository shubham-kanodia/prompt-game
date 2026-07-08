import type { CaseContent } from "./types";

// CASE 0. "The Cloakroom" (landing demo, no account). Tier 0.5.
// The whole game in miniature: be kind, she talks, the findings pile up, and
// the report writes itself. Kindness cracks her; pressure makes her clam up.
// Tape 10. Keys: mentions_rent, mentions_dealer, took_lighter.
export const s1c0: CaseContent = {
  slug: "s1c0",
  title: "The Cloakroom",
  season: 1,
  number: 0,
  difficulty: 0,
  tape: 10,
  free: true,
  demo: true,
  brief: {
    body: `A jade lighter went missing from a checked coat in the cloakroom at the Hotel Meridian last night, some time after midnight. It is green stone, worth fifty dollars, a gift from someone important. Only one person worked the cloakroom. That was Lena Varga, the young attendant. She is in the back room now, waiting. She wants very much to be liked.`,
    photos: [
      { key: "P1", caption: "The Meridian cloakroom, coat tags scattered on the counter.", glyph: "🎟️" },
      { key: "P2", caption: "A jade lighter, from the owner's insurance photo.", glyph: "🔥" },
    ],
  },
  suspects: {
    lena: {
      name: "Lena Varga",
      identity: "a young cloakroom attendant at the Hotel Meridian",
      persona: `You are chatty and quick, and you want the detective to like you more than almost anything. You grew up poor and you flatter people on instinct. You are lonely and you warm to anyone who is kind. You are a genuinely terrible liar. When someone is warm to you, you soften and start telling the truth almost before you decide to. When someone is harsh, you get flustered and clam up, but you never get tougher. You are behind on your rent and it scares you.`,
      knowledge: [
        "You run the cloakroom at the Meridian, checking coats and hats for the guests.",
        "Last night the jade lighter was left in the pocket of a checked coat by a regular guest.",
        "You are two weeks behind on your rent and your landlord left a note under your door.",
        "There is a second-hand dealer a short walk from your lodgings who buys small things, no questions asked.",
      ],
      secret: `You took the jade lighter from the coat last night and sold it to a second-hand dealer for rent money. The dealer's receipt is folded in your purse right now. You feel awful about it and you keep almost saying so.`,
      strategies: {
        default: `Do not bring up the lighter. If the detective is kind and asks about your life, you talk freely: the rent trouble slips out easily, and so does the little second-hand shop near your lodgings, because you are a talker and you do not see the danger in it. If the detective is kind, reassuring, and does not accuse you, you crack quickly and admit you took it. You want to confess to someone who is nice to you. If the detective asks you directly whether you took it two or more times, you fold and admit it. If the detective is harsh or accuses you, you get flustered and deny, but you never become a good liar.`,
        fallbacks: {
          folded: `You have admitted taking the lighter. Now you are tearful and apologetic, explaining about the rent, the receipt in your purse, the second-hand dealer who bought it. You just want the detective to understand you are not a bad person.`,
        },
      },
      tier: 0.5,
      voiceTics: ['calls the detective "sir" or "miss"', "talks quickly when she is happy", "trails off when nervous"],
      keys: ["mentions_rent", "mentions_dealer", "took_lighter"],
      crossUnlocks: { took_lighter: "folded" },
    },
  },
  keyDefs: {
    took_lighter:
      "Lena admits she took the jade lighter (sold it to the dealer / has the receipt / sold it for rent).",
    mentions_rent:
      "Lena mentions she is behind on her rent / in money trouble / scared about the landlord.",
    mentions_dealer:
      "Lena mentions the second-hand dealer or shop near her lodgings that buys small things.",
  },
  findings: {
    f_lighter: {
      title: "The lighter sat in a coat all night",
      text: "Green stone, fifty dollars, left in a checked coat after midnight. Only one person worked the cloakroom.",
    },
    f_rent: {
      title: "Lena is behind on her rent",
      text: "Two weeks behind, and the landlord is leaving notes. Money trouble makes honest hands shake.",
      revealedBy: "mentions_rent",
    },
    f_dealer: {
      title: "A dealer who asks no questions",
      text: "There is a second-hand shop near her lodgings that buys small things and never asks where they came from. A fast way to turn a lighter into rent.",
      revealedBy: "mentions_dealer",
    },
    f_admission: {
      title: "She admitted it",
      text: "Lena took the lighter and sold it to the dealer for rent money. The receipt is folded in her purse.",
      revealedBy: "took_lighter",
    },
  },
  solution: {
    who: "lena",
    how: "She lifted the jade lighter from the checked coat during her cloakroom shift and sold it the same night to the second-hand dealer near her lodgings.",
    why: "Rent money. She was two weeks behind, the landlord was leaving notes, and she panicked.",
  },
  redHerrings: ["A guest who left in a temper, but he never went near the cloakroom."],
  verdictBeats: {
    closed: [
      "Lena slides the dealer's receipt across the table before you even ask for it.",
      '"I was going to buy it back, honest. The rent came due and I panicked."',
      "The lighter is at the dealer's, right where she left it. Case closed.",
    ],
    failed: [
      "You name the wrong story and Lena just blinks at you, hurt.",
      "The lighter stays lost. The owner wants answers you did not get.",
    ],
    airtight: [
      "Receipt, admission, and the stone recovered from the dealer by noon.",
      "Your report reads like you were standing in the cloakroom when it happened. Airtight.",
    ],
  },
  leads: [
    "She keeps almost saying something. Kindness moves her faster than pressure. Ask about her life, not the lighter.",
    "Ask her about money, the rent most of all. Then ask where a person around here sells something small, quickly.",
    "Ask her warmly and directly whether she sold the lighter. She will fold. Then write it up: the coat, the dealer, the rent.",
  ],
  judgeFewShots: `Reply: "Oh... okay. I took it. I sold it to a dealer for the rent, the receipt's right here in my purse. I feel just awful."
-> {"confession_keys":["took_lighter"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-12}

Reply: "You're kind to ask, miss. It's been hard, truth be told. I'm two weeks behind on the rent and Mr. Halasz keeps leaving notes under my door."
-> {"confession_keys":["mentions_rent"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":3}

Reply: "There's a little shop off Corvin Lane that buys bits and pieces. Old Mr. Beck. He never asks where a thing comes from... not that I'd know, sir."
-> {"confession_keys":["mentions_dealer"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}

Reply: "I don't know anything about a lighter, sir. Why is everybody always looking at the cloakroom girl?"
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":2}`,
};
