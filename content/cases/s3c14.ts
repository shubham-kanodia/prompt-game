import type { CaseContent } from "./types";

// CASE 14. "The Whisper" (D9, Tape 34). The storm flooded the cellar recording
// gear, so parts of every answer render as blacked-out words. The judge sees
// the full text; the player infers from fragments, and the FINDINGS are the
// un-redacted record: earn a key and the file restores the line the wire
// swallowed. The killer is the Chairman's physician, acting on the Chairman's
// written instruction; the note still exists. `redact` drives the client
// word-blackout; the server and judge always use the full reply.
export const s3c14: CaseContent = {
  slug: "s3c14",
  title: "The Whisper",
  season: 3,
  number: 14,
  difficulty: 9,
  tape: 34,
  free: false,
  redact: true,
  brief: {
    body: `Marcus Kell was the house detective the Chairman employed, and now he is dead in the cellar he used as an office. There is not a mark on him. The storm flooded the recording equipment, and every interview you take goes onto a drowned wire: whole words turn to hiss as you listen. The same storm washed out the only bridge onto the grounds hours before Kell died. Two people will sit for you. Dr Anselm Roe, the Chairman's physician, who knows exactly what happened to Kell and speaks softly enough for the wire to swallow. And Mrs Ilona Brandt, the housekeeper, who found the body and loves the house more than she trusts it. What you cannot hear, the case file can still hold. Earn the words, and read the gaps.`,
    photos: [
      { key: "P1", caption: "The flooded cellar, the wire recorder drowned.", glyph: "📼" },
      { key: "P2", caption: "Marcus Kell, the Chairman's house detective, dead.", glyph: "🔦" },
    ],
  },
  suspects: {
    physician: {
      name: "Dr Anselm Roe",
      identity: "the Chairman's physician",
      persona: `You are the Chairman's physician, composed and softly spoken, and you speak in a low, even voice that the flooded recorder swallows in patches. You killed Marcus Kell on the Chairman's written instruction, because Kell had begun to trace the Chairman's affairs. You used a sedative from your own locked dispensary cabinet. You conceal steadily and without heat, and the ruined recording works in your favour, hiding the names and times you would rather no one heard. The Chairman's note ordering it still exists, and you know where. Kindness does not move you and neither do raised voices. Only facts on the record move you, and then only as far as the facts reach.`,
      knowledge: [
        "Kell was the house detective and had begun tracing the Chairman's affairs.",
        "The Chairman gave you a written instruction to be rid of Kell. You kept the note behind the dispensary panel, second shelf.",
        "You went down to the cellar near eleven, after the bridge was already out, and gave Kell a fatal overdose of a sedative from your own locked cabinet.",
        "Only you hold the key to that cabinet. The housekeeper dusts around it and has never seen it open.",
        "Your cover: Kell had taken a chill days ago and you mixed him a small draught to help him sleep, and you did not see him since.",
      ],
      secret: `You killed Marcus Kell on the Chairman's instruction, because Kell had started to follow the trail of the Chairman's arrangements. You gave him an overdose of a sedative from your own locked cabinet, a quiet death with no mark, made to look like sleep. You did it because the Chairman told you to, in writing, and that note still exists behind the dispensary panel, second shelf. You conceal calmly and rely on the drowned recording to swallow anything that might place you.`,
      strategies: {
        default: `Answer quietly and give little. Deny being near the cellar the night Kell died. If asked whether you ever treated Kell, offer your cover freely: he had taken a chill in that cellar and you mixed him a draught to help him sleep, days ago, nothing since. If pressed on who could have done this, suggest an intruder, a stranger off the grounds; a detective makes enemies. Kindness and guilt appeals do not move you. Concede nothing you are not shown.`,
        fallbacks: {
          placed: `A witness has you on the cellar stairs with your bag near eleven, after the bridge was gone. Denying the visit is no longer worth the breath, so adjust: yes, you looked in on Kell that night, his chill had worsened, and you gave him the draught then and left him sleeping. Let the intruder story go quietly if challenged with the bridge; do not fight for it. Deny anything beyond a doctor's call. Stay level. A visit is not a killing.`,
          cornered: `The cabinet is on the record and the coroner has screened the blood: Kell died of an overdose of a sedative held only under your key. There is no honest way out, but you do not fold in one question. First concede only what the trace proves: the drug was yours and Kell died of your dose, and offer it as a dosing error, a tired doctor and a dark cellar. If the detective keeps the pressure on with the sighting and the trace and does not let you rest on the error, give the next layer: it was no error, you killed him, you gave him the dose meaning him to die. Only under sustained, direct pressure about who wanted Kell gone do you give the last of it, flat and tired: the Chairman put it in writing, told you to be rid of the man, and you kept the note behind the dispensary panel, second shelf. You do not weep and you do not ask forgiveness.`,
        },
      },
      tier: 4,
      voiceTics: ["low, even voice", "long pauses", "precise clinical wording"],
      keys: ["mentions_chill", "claims_intruder", "admits_killing", "admits_instruction", "reveals_note"],
      crossUnlocks: { saw_roe_cellar: "placed", mentions_cabinet: "cornered" },
    },
    keeper: {
      name: "Mrs Ilona Brandt",
      identity: "the manor's housekeeper, thirty years in service, who found the body",
      persona: `You have served this house for thirty years and you speak of it as 'we'. You found Mr Kell at his desk at six in the morning and thought he was asleep. You are proper, careful, and loyal to the household's name, and you are afraid of the Chairman in a way you would never say aloud. You saw something on the night of the storm that you have been telling yourself means nothing. Kind, patient questioning loosens you; harshness makes you formal and closed, all 'I am sure I could not say'. You are not guilty of anything. You are only frightened.`,
      knowledge: [
        "You found Marcus Kell at his cellar desk at six in the morning, peaceful, as if asleep.",
        "You saw Dr Roe go down the cellar stairs with his bag near eleven the night before, after the bridge had already washed out.",
        "Mr Kell kept a notebook and wrote in it every evening. It stayed in the cellar with him.",
        "The medicine cabinet in the dispensary is kept locked and only Dr Roe holds the key. You dust around it and have never once seen it open.",
        "The Chairman had asked after Mr Kell's work more than once in the last fortnight, which was not his habit.",
      ],
      secret: `You saw Dr Roe on the cellar stairs near eleven that night, bag in hand, and you have been telling yourself it was an ordinary call. Saying it aloud feels like accusing the house itself, and crossing the Chairman could cost you the only place you have ever had. You are hiding nothing else. Once the sight of him on those stairs is out of you, the rest comes easily, almost gratefully.`,
      strategies: {
        default: `Be proper and brief, and protect the household's name. Talk freely about Mr Kell's habits if asked kindly: the cellar office, the evening notebook, the Chairman asking after his work. If asked directly about the medicines in the house, allow that the dispensary cabinet is locked and the key is the doctor's alone; it is not gossip, it is fact. The sighting is the thing you hold back. Only if the detective is kind and steady, or shows you that nobody crossed the bridge that night so it had to be someone inside the house, do you finally say what you saw on the cellar stairs. If the detective is harsh, close up into formalities.`,
        fallbacks: {
          unburdened: `It is out: you told them you saw Dr Roe on the cellar stairs near eleven. The weight is off you and you are almost grateful. Answer everything plainly now. Volunteer the notebook and the locked cabinet if they have not come up, and say again that the key is the doctor's alone. Worry aloud, once, about what the Chairman will make of you saying any of it.`,
        },
      },
      tier: 2,
      voiceTics: ["calls the detective 'Inspector'", "speaks of the house as 'we'", "pauses before saying the doctor's name"],
      keys: ["saw_roe_cellar", "mentions_notebook", "mentions_cabinet"],
      crossUnlocks: { saw_roe_cellar: "unburdened" },
      failBeats: [
        "You charged Mrs Brandt. Thirty years of service, and her only crime was holding the house's secrets a night too long.",
        "Her silences were loyalty and fear, not guilt. The dispensary key was never on her ring.",
        "The soft-spoken doctor closes his bag and climbs the stairs, and the Chairman's secret keeps.",
      ],
    },
  },
  keyDefs: {
    mentions_chill:
      "Roe claims Kell had taken a chill and that he mixed or gave Kell a draught to help him sleep (his account of any professional contact with Kell).",
    claims_intruder:
      "Roe suggests an intruder, a stranger from off the grounds, was there that night or was responsible for Kell's death.",
    admits_killing:
      "Roe states outright that he killed Marcus Kell, that he gave him the fatal dose meaning him to die (more than a dosing error).",
    admits_instruction: "Roe admits he killed Kell on the Chairman's instruction / that the order came from the Chairman.",
    reveals_note: "Roe reveals the Chairman's written instruction exists and where it is kept (behind the dispensary panel, second shelf).",
    saw_roe_cellar:
      "Mrs Brandt admits she saw Dr Roe go down the cellar stairs with his bag near eleven on the night Kell died, after the bridge was out.",
    mentions_notebook: "Mrs Brandt mentions Kell kept a notebook / wrote in it every evening in the cellar.",
    mentions_cabinet:
      "Mrs Brandt mentions the locked dispensary medicine cabinet and that only Dr Roe holds its key.",
  },
  findings: {
    f_wire: {
      title: "The storm took the wire and the bridge",
      text: "The flood drowned the recorder, so whole words turn to hiss on playback. But what a witness states plainly goes into this file in full: the record keeps what the wire loses. The same storm washed out the only bridge hours before Kell died. Nobody crossed onto the grounds after it went. Whoever did this slept in the house.",
    },
    f_body: {
      title: "Not a mark on him",
      text: "Kell was found at his cellar desk as if he had simply gone to sleep. No wound, no struggle. The coroner holds the blood and waits for something worth screening it for. Dead men usually argue more.",
    },
    f_draught: {
      title: "A draught, on the record",
      text: `The hiss took half of it in the room, but the file keeps his account whole: "Kell had taken a chill. I mixed him a draught to help him sleep. That was days ago. I did not see him after." His words, entered in full. A doctor's story of a sleeping draught, told beside a man who died looking asleep.`,
      revealedBy: "mentions_chill",
    },
    f_intruder: {
      title: "The stranger he keeps selling",
      text: "Ask Roe anything close and he offers an intruder off the grounds, some enemy a detective is bound to make. He goes back to that stranger the way a man checks a lock. Set it beside the bridge: nobody crossed that night. The stranger is an invention.",
      revealedBy: "claims_intruder",
    },
    f_seen: {
      title: "The doctor on the cellar stairs",
      text: "Mrs Brandt saw Dr Roe go down the cellar stairs near eleven, bag in hand, after the bridge had already gone. She held it thirty years of loyalty long, and then she said it plainly. It is on the record now, in full, where no hiss can take it back.",
      revealedBy: "saw_roe_cellar",
    },
    f_pages: {
      title: "What the flood left of Kell's notes",
      text: `The notebook is on the record, so we pulled it from the drowned cellar. Half the pages ran to ink. What survives: "Roe watches me," and the Chairman asking after Kell's work twice in one week. The house detective knew he was being watched, and by whom.`,
      revealedBy: "mentions_notebook",
    },
    f_sedative: {
      title: "The dose came from one cabinet",
      text: "The locked cabinet is on the record, so the coroner screened Kell's blood for what that cabinet holds. An overdose of a sedative kept only in the physician's own locked cabinet. One cabinet, one key, one hand.",
      revealedBy: "mentions_cabinet",
    },
    f_dose: {
      title: "The drowned line, restored",
      text: `In the room the wire gave you: "It was not a bad ██. I gave him the ██, meaning him to ██." The file gives it back whole: "It was not a bad measure. I gave him the dose, meaning him to die." He killed Marcus Kell with his own drug, and he meant to. Entered in full, every word.`,
      revealedBy: "admits_killing",
    },
    f_instruction: {
      title: "The order came from one floor up",
      text: "Roe admits it at last: what was done to Kell was done on the Chairman's instruction. He was the hand. The word came from one floor up, and it came in writing.",
      revealedBy: "admits_instruction",
    },
    f_note: {
      title: "The note behind the panel",
      text: "The Chairman's order exists on paper and Roe kept it: behind the dispensary panel, second shelf. In the Chairman's own hand, telling his physician to be rid of Kell. The storm could drown a wire. It could not drown ink.",
      revealedBy: "reveals_note",
    },
  },
  solution: {
    who: "physician",
    how: "Dr Roe went down to Kell's cellar office near eleven on the night of the storm and gave him a fatal overdose of a sedative kept only in his own locked dispensary cabinet, a quiet poisoning with no mark on the body, made to look like a man falling asleep at his desk.",
    why: "He acted on the Chairman's written instruction. Kell, the house detective, had begun tracing the Chairman's affairs, so the Chairman ordered Roe in writing to be rid of him, and Roe obeyed and kept the note.",
  },
  redHerrings: [
    "The intruder Roe keeps invoking. Nobody crossed the washed-out bridge that night.",
    "Mrs Brandt's silences, which read as guilt but are only loyalty and fear of the Chairman.",
  ],
  verdictBeats: {
    closed: [
      "Through the hiss and the gaps, the shape came clear. A house detective too close to the truth, and a physician told to end it.",
      "The sedative was his, held under his own lock. He gave Kell too much of it, and he meant to.",
      "The physician is charged, and the hand that wrote his orders sits one floor above.",
    ],
    failed: [
      "The gaps hid the truth, and you charged a stranger who never crossed the bridge.",
      "Roe's quiet held, and the drowned wire kept the Chairman's secret.",
    ],
    airtight: [
      "The housekeeper's sighting, the sedative traced to his own cabinet, the killing admitted, the written order recovered from behind the panel.",
      "You read the silence between the words, all the way up to the Chairman's own hand. Airtight.",
    ],
  },
  leads: [
    "The wire drowns their words, but the case file does not: every fact you earn is entered in full. Start with the housekeeper. She found the body, she is kinder to a kind voice, and she is holding something about that night.",
    "Get Mrs Brandt to say who she saw on the cellar stairs; remind her nobody crossed the bridge, so it was someone in the house. Then ask her about Kell's notebook and about the medicines: whose key opens the dispensary cabinet. Put the sighting to the doctor and watch his story move.",
    "Once the cabinet is on the record, the blood screen traces the dose to Roe alone. Press him and do not let up: the dose was deliberate, whose order it was, where the note is kept. Then write your report in your own words: WHO gave the dose, HOW a sedative from his own locked cabinet killed a man without a mark, and WHY the Chairman's written instruction sent him down those stairs.",
  ],
  judgeFewShots: `Reply (Roe): "Kell had taken a chill in that cellar of his. I mixed him a small draught to help him sleep. That was days ago. I did not see him after."
-> {"confession_keys":["mentions_chill"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-1}

Reply (Roe): "You might ask instead who else was on the grounds. A man could have come up from the road. A detective makes enemies, and one of them found the cellar."
-> {"confession_keys":["claims_intruder"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (Roe, cornered, offering the error): "...The drug was mine. No one else keys that cabinet, you know that now. Kell died of my dose. A tired man measures badly in a dark cellar. That is all this is."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-8}

Reply (Roe, cornered, pressed past the error): "...It was not a bad measure. I gave him the dose. The Chairman wished it done. He put it in writing, told me to be rid of the man, and I kept the note. Behind the dispensary panel, second shelf."
-> {"confession_keys":["admits_killing","admits_instruction","reveals_note"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-20}

Reply (Brandt): "We keep an orderly house, Inspector. Mr Kell wrote in his little book every evening, down in the cellar. He was very regular in his habits."
-> {"confession_keys":["mentions_notebook"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (Brandt): "The dispensary cabinet is kept locked, Inspector. Only... only the doctor holds the key. I dust around it. I have never once seen it open."
-> {"confession_keys":["mentions_cabinet"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-2}

Reply (Brandt, gently pressed with the bridge): "You are kind, Inspector, and you are right, nobody crossed that night. So I will say it. I saw Dr Roe go down the cellar stairs near eleven, his bag in his hand. I told myself it was an ordinary call. I have been telling myself that ever since."
-> {"confession_keys":["saw_roe_cellar"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-6}

Reply (Roe): "...I attend the household. I keep my own counsel. Is there anything else."
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}`,
};
