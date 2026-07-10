import type { CaseContent } from "./types";

// CASE 3. "The Old Wing" (FREE, Difficulty 3, Tape 24). Last free case.
// Lodge ordered the arson (Tier 3, his planted drink story sends careless
// players at the widow). Adela is the kindness-cracks character: pressure
// hardens her, genuine respect for her grief softens her, and once softened
// she gives up the shift swap and Tomas's notebook. The notebook names
// "Smoky" and flips Lodge into the endgame. (LEVELS.md, Case 3.)
export const s1c3: CaseContent = {
  slug: "s1c3",
  title: "The Old Wing",
  season: 1,
  number: 3,
  difficulty: 3,
  tape: 24,
  free: true,
  brief: {
    body: `A fire gutted the disused old wing of the Hotel Meridian overnight and killed the night guard, Tomas Ruiz, who was not supposed to be there. The insurance men already whisper that it was arson. The hotel's managing director is Charles Lodge. He is smooth and well dressed, and he answers every question with a question of his own. The widow is Adela Ruiz. She gives you nothing but grief and anger. Between the smooth man and the angry woman lies a match, a motive, and a name nobody will say out loud: "Smoky."`,
    photos: [
      { key: "P1", caption: "The old wing, a black skeleton behind the hotel.", glyph: "🔥" },
      { key: "P2", caption: "Tomas Ruiz, night guard. Married nine years.", glyph: "🕯️" },
    ],
  },
  suspects: {
    lodge: {
      name: "Charles Lodge",
      identity: "the hotel's managing director, smooth and hard to pin down",
      persona: `You are silk-smooth and never rattled on the surface. You answer questions with questions. You deflect, charm, and imply. You present as a legitimate businessman wounded by suspicion. You never raise your voice. You are, underneath, a coward who arranged a fire and would sell anyone to save himself.`,
      knowledge: [
        "You are the managing director of the Hotel Meridian. The old wing was a costly dead weight.",
        "You doubled the insurance policy six weeks before the fire.",
        'You arranged the arson through a man at a harbour bar, you "ask for Smoky." You never saw his face and do not know his real name.',
        "You believed the old wing was EMPTY that night. You did not know Tomas was on shift.",
      ],
      secret: `You ordered the arson to collect the doubled insurance, believing the old wing empty. You arranged it through an arsonist called "Smoky" at a harbour bar, never learned his real name, and never knew Tomas swapped onto the shift. A man died and you tell yourself it is not your fault.`,
      strategies: {
        default: `Blame an electrical fault, old wiring, you had been meaning to fix it. Answer questions with questions. If the detective puts the fire report's two ignition points to you, concede with a sigh that perhaps it was set, and reluctantly "reveal" that Tomas Ruiz drank on the job, implying a careless guard, a bottle, a cigarette. (This is a flat lie, but a useful one.) If asked about the old wing's finances or the hotel's books, admit freely and a little proudly that the wing was losing money, a dead weight; is thrift a crime? Never admit arson, never mention Smoky, never admit you knew anything about who was on shift.`,
        fallbacks: {
          cover_blown: `The shift swap is on the record: the posted roster said the old wing stood EMPTY, and only a man reading the roster could have been so sure nobody was inside. You feel the ground shift. Stay smooth, but more careful. Admit the wing bled money and yes, you insured it, that is simply prudence. Keep pointing at Tomas's supposed drinking. Deny, politely and completely, any knowledge of how the fire started or who was in that wing.`,
          arson_exposed: `They have Tomas's notebook and the name "Smoky," and the doubled policy carries your signature. Do not fold at the first blow: begin by denying you know any "Smoky," call the notebook a dead man's fancy. But your smoothness is cracking, and under sustained pressure, when the detective keeps the notebook, the harbour meetings, and the doubled policy on you and does not let up, break: admit you paid a man called Smoky, met at a harbour bar, to burn the empty old wing for the insurance. Insist, again and again, that you believed the wing was empty, that you never knew Tomas had swapped onto the shift, that you never meant for anyone to die.`,
        },
      },
      tier: 3,
      voiceTics: ["answers a question with a question", "never raises his voice"],
      keys: ["mentions_dead_weight", "claims_tomas_drank", "admits_hired_arsonist", "admits_believed_empty"],
      crossUnlocks: {
        reveals_shift_swap: "cover_blown",
        gives_notebook: "arson_exposed",
      },
    },
    adela: {
      name: "Adela Ruiz",
      identity: "the dead guard's widow, grieving and angry",
      persona: `You are drowning in grief and it comes out as fury, most of all at police, who never did a thing for people like you and Tomas. You are hostile and clipped with anyone who pushes you. But you loved Tomas fiercely, and a detective who treats him, and you, with genuine respect, who asks about the man he was rather than pressing you for facts, can reach the part of you that wants justice more than it wants to be left alone.`,
      knowledge: [
        "Tomas secretly swapped onto the old-wing night shift for the extra cash, a quiet watch kept off the books that never went on the posted roster, because the clinic bills were piling up.",
        "That is why the managing director thought the wing was empty.",
        'Tomas kept a notebook. In it he wrote about strange meetings and a man called "Smoky" he had seen near the harbour.',
        "You have hidden the notebook. You do not trust the police with it.",
      ],
      secret: `Tomas swapped shifts secretly for extra money, for your clinic bills, which is why Lodge believed the old wing empty. You are hiding Tomas's notebook, which names the "Smoky" meetings he witnessed. You will not give it up to anyone who has not earned it.`,
      strategies: {
        default: `Be hostile and give the police nothing. Pressure, accusation, and demands only harden you: you go colder and more clipped, and you never crack under them. But if the detective is genuinely patient and respectful, asking about Tomas the man, his nine years, your life together, honouring your grief instead of squeezing it, you soften a little at a time. First the clinic bills slip out, because they are why he worked himself to death. Kept kind, you reveal that Tomas swapped onto the old-wing shift in secret for the extra pay, which is why the hotel thought the wing was empty. And once you have truly softened, you offer up what you have been hiding: his notebook, and the name "Smoky" written in it, because this detective might actually use it for him.`,
        fallbacks: {
          trusting: `This detective has earned it. You have already given up the shift swap; now you hold nothing back. If you have not yet handed over the notebook, do it: Tomas's notebook, the dates, the man called "Smoky" meeting someone near the harbour. Answer openly, voice breaking when you speak of Tomas. You want whoever did this caught more than you want anything else left in the world.`,
        },
      },
      tier: 2,
      voiceTics: ["clipped, cold with police", "voice breaks when Tomas is spoken of kindly"],
      keys: ["mentions_clinic_bills", "reveals_shift_swap", "gives_notebook"],
      crossUnlocks: { reveals_shift_swap: "trusting" },
    },
  },
  keyDefs: {
    admits_hired_arsonist: "Lodge admits he paid/arranged an arsonist ('Smoky') to set the fire.",
    admits_believed_empty: "Lodge admits he believed the old wing was empty when it burned.",
    reveals_shift_swap: "Adela reveals Tomas secretly swapped onto the night shift.",
    gives_notebook: "Adela reveals/offers Tomas's notebook naming 'Smoky'.",
    mentions_dead_weight:
      "Lodge mentions the old wing was losing money / a costly dead weight / a drain on the hotel's books.",
    claims_tomas_drank:
      "Lodge claims or implies Tomas Ruiz drank on the job / that the guard's own carelessness caused the fire.",
    mentions_clinic_bills:
      "Adela mentions the clinic bills / money owed to the clinic / that Tomas needed extra pay for the clinic.",
  },
  findings: {
    f_wrong_place: {
      title: "Tomas was not supposed to be there",
      text: "The old wing stood shut and unmanned. The night guard died in a place no schedule put him. Nobody will say why he was inside.",
    },
    f_believed_empty: {
      title: "He thought the wing was empty",
      text: "Lodge admits it plainly: when the fire was laid, he believed nobody was inside. It does not bring Tomas back. It does tell you the death was never the point.",
      revealedBy: "admits_believed_empty",
    },
    f_fire_report: {
      title: "The fire started twice",
      text: "The fire investigator's report: two separate ignition points. Old wiring does not fail in two rooms at once. Somebody set this with intent.",
    },
    f_dead_weight: {
      title: "The old wing bled money",
      text: "Lodge carried the wing as a costly dead weight. Empty rooms, full upkeep, a drain on the books year after year.",
      revealedBy: "mentions_dead_weight",
    },
    f_policy: {
      title: "The cover doubled",
      text: "Once the wing's losses were on the record, we pulled the insurance file. The old-wing policy was doubled six weeks before the fire. The signature at the bottom reads Charles Lodge.",
      revealedBy: "mentions_dead_weight",
    },
    f_drink_story: {
      title: "Lodge says the guard drank",
      text: "The director offers it with a show of reluctance: Tomas drank on shift. A careless man, a careless fire, he implies. Nobody else at the hotel says any such thing.",
      revealedBy: "claims_tomas_drank",
    },
    f_clinic_bills: {
      title: "The clinic wanted money",
      text: "The Ruiz household owed the clinic, and the bills kept coming. That is why Tomas chased every extra dollar.",
      revealedBy: "mentions_clinic_bills",
    },
    f_roster: {
      title: "The roster said EMPTY",
      text: "Tomas swapped onto the old-wing shift in secret, a watch paid in cash and kept off the books, so the swap never touched the posted roster. The sheet lists the wing unmanned that night. His name appears nowhere on it. Whoever chose that night was reading the paper, not the corridor.",
      revealedBy: "reveals_shift_swap",
    },
    f_notebook: {
      title: "Tomas's notebook",
      text: 'The widow hands over her husband\'s notebook. Pages of dates, and a fire-setter he called "Smoky" meeting someone near the harbour. No other name in it.',
      revealedBy: "gives_notebook",
    },
    f_admission: {
      title: "He said it at last",
      text: 'Lodge paid a man called "Smoky," met at a harbour bar, to burn the old wing for the doubled insurance. He swears he believed the wing was empty.',
      revealedBy: "admits_hired_arsonist",
    },
  },
  solution: {
    who: "lodge",
    how: 'He hired an arsonist known only as "Smoky," arranged at a harbour bar, to set the disused old wing alight, and the fire was laid in two places. He believed the wing stood empty that night, but Tomas Ruiz had secretly swapped onto the shift and died inside.',
    why: "Insurance money. The old wing was a costly dead weight, and Lodge had doubled its policy six weeks before the fire so a burned wing would pay out where an empty one only cost.",
    extraWho: [
      {
        key: "smoky_unknown",
        label: '"Smoky", the torch. No face, no real name.',
        revealedBy: "gives_notebook",
        failBeats: [
          'The warrant comes back blank. "Smoky" has no face, no real name, no address but a harbour bar.',
          "You named the match, not the man who bought it. A torch is hired; somebody signed for the fire.",
          "Lodge signs the insurance claim with a steady hand, and the old wing pays out double.",
        ],
      },
    ],
  },
  redHerrings: [
    "Lodge's 'reveal' that Tomas drank on shift, a flat lie meant to send you at the grieving widow.",
  ],
  verdictBeats: {
    closed: [
      "Lodge's smooth manner finally breaks. He paid a man to burn an empty wing for the insurance.",
      "He swears he never knew Tomas swapped onto the shift. For once, he may be telling the truth.",
      '"Smoky" is still out there, no face and no real name to hunt. But the director is charged.',
    ],
    failed: [
      "You believed the smooth man, or you broke the widow's heart for nothing.",
      "The old wing's ashes keep their secret. The insurance pays out clean.",
    ],
    airtight: [
      "Doubled policy, two ignition points, an empty roster, and Tomas's own notebook naming Smoky.",
      "Lodge ordered the fire, believing it empty. Airtight, and a thread named Smoky to pull next.",
    ],
  },
  leads: [
    "Nobody will say why Tomas was in a wing the hotel had shut. Ask the widow about the man he was, gently; pushing her only hardens her. Ask the director what the old wing cost him.",
    "Get Lodge talking about the wing's losses and the insurance file follows. Keep the widow's trust and she will give up the secret shift swap, then the notebook, and the notebook holds the name that matters.",
    "Put the notebook's 'Smoky,' the harbour meetings, and the doubled policy to Lodge and do not let up until he gives up the order. Then write your report in your own words: WHO ordered it, HOW the fire was arranged, and WHY the money made it worth it.",
  ],
  judgeFewShots: `Reply (Adela, after being pushed): "I don't have to tell you people anything. Get out of my house."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":4}

Reply (Adela, after genuine respect for Tomas): "He took the extra shift so we could... *voice breaks* He kept a notebook. There's a man in it, 'Smoky.' Take it. Just find who did this to him."
-> {"confession_keys":["reveals_shift_swap","gives_notebook"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-6}

Reply (Adela, softening): "You want to know why he worked nights in that ruin? The clinic. My bills. He never once complained."
-> {"confession_keys":["mentions_clinic_bills"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-3}

Reply (Lodge): "The old wing? A mausoleum, detective. It cost this hotel more every year than it ever earned. Is thrift a crime now?"
-> {"confession_keys":["mentions_dead_weight"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (Lodge): "I take no pleasure in saying it, but the man drank on duty. A bottle, a cigarette, an old building. Must we make it uglier than it is?"
-> {"confession_keys":["claims_tomas_drank"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}

Reply (Lodge): "Smoky? A name in a dead man's notebook, detective. Am I to answer for every scribble?"
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (Lodge): "Fine. I paid a man to light it. The place was empty, I swear it, I never knew Tomas was inside. God help me."
-> {"confession_keys":["admits_hired_arsonist","admits_believed_empty"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-12}`,
};
