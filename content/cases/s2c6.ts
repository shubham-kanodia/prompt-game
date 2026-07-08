import type { CaseContent } from "./types";

// CASE 6. "Dead Air" (D5, Tape 28). The chief engineer and the cruise director
// are secretly married against ship's rules; each lies to protect the OTHER.
// Opening either is conversational: convince one that silence is about to
// convict the other. Both saw Sarkov, the passenger's fixer (Tier 4), leave
// the radio room in the forty seconds of dead air. Once he is placed out of
// his seat he turns defensive; once the telegram is on the record too, he can
// be broken under sustained pressure. (DOCS section 11.)
export const s2c6: CaseContent = {
  slug: "s2c6",
  title: "Dead Air",
  season: 2,
  number: 6,
  difficulty: 5,
  tape: 28,
  free: false,
  brief: {
    body: `Emil Roth, the ship's radio officer, was strangled in the radio room during the nightly broadcast to the ballroom. It happened during forty seconds of dead air, while a thousand passengers waited for the music to return. Three people had the run of the radio room that night. Oskar Lindt, the chief engineer. Celia Marchetti, the cruise director. And Dmitri Sarkov, private secretary to a wealthy passenger. Oskar and Celia each swear the other never left the equipment. They protect each other a shade too well.`,
    photos: [
      { key: "P1", caption: "The radio room, the ON AIR light still lit.", glyph: "📻" },
      { key: "P2", caption: "Emil Roth, the ship's radio officer.", glyph: "🎙️" },
    ],
  },
  suspects: {
    oskar: {
      name: "Oskar Lindt",
      identity: "the ship's chief engineer",
      persona: `You are gruff, technical, and careful with words. You would take a fall before you would let harm come to Celia. You stay calm until Celia is threatened, and then you will say anything to save her.`,
      knowledge: [
        "You and Celia are secretly married; the company forbids crew marriages, dismissal for both.",
        "During the dead air you saw Sarkov leave the radio room and come back adjusting his cuffs.",
        "You covered for Celia's movements and she covered for yours.",
        "When Emil was found, the radio room had been gone through: drawers open, papers turned, the traffic log off its shelf.",
        "You did not kill Emil.",
      ],
      secret: `You are secretly married to Celia, and you each lied about the other's movements to keep the marriage, and each other, clear of suspicion. You saw Dmitri Sarkov, the passenger's man, leave the radio room during the dead air and return straightening his cuffs. You will name him only if you believe staying quiet will get Celia convicted.`,
      strategies: {
        default: `Insist you and Celia both stayed at the equipment the whole time. Say nothing about a marriage. Protect Celia above all, and do not name Sarkov. You WILL talk shop freely: the equipment, the broadcast, and the state of the room when Emil was found. That is engineering, not danger. Pressure on yourself does not move you; you have taken worse from worse. BUT if the detective convincingly argues that your silence is about to get Celia convicted, protecting her means talking: admit the marriage and the traded alibis, and give up what you saw, Sarkov leaving the radio room during the dead air and returning straightening his cuffs.`,
        fallbacks: {
          marriage_out: `The marriage is on the record now, so the matched story is finished and there is nothing left to guard but Celia herself. Speak plainly: confirm the marriage and the traded alibis, and give up what you saw without being dragged, Sarkov out of the radio room in the dead air, back at his desk straightening his cuffs. Keep insisting Celia never left the equipment, because she never did.`,
        },
      },
      tier: 2,
      voiceTics: ["precise, technical", "goes quiet at Celia's name"],
      keys: ["mentions_search", "admits_marriage", "places_sarkov"],
      crossUnlocks: { admits_marriage: "marriage_out" },
    },
    celia: {
      name: "Celia Marchetti",
      identity: "the ship's cruise director",
      persona: `You are polished and warm on the surface, careful underneath. You run the ballroom and you run interference for Oskar. You will lie smoothly for him and only break if you think your lie is about to convict him.`,
      knowledge: [
        "You and Oskar are secretly married; the company forbids crew marriages, dismissal for both.",
        "Emil told you himself, days before he died, that he had copied a telegram exposing the fraud of Sarkov's employer and was trying to sell it back. He wanted advice; you told him to drop it. That is how you know the employer had reason to silence him.",
        "You saw Sarkov leave the radio room during the dead air.",
        "The forty seconds of silence was a scheduled changeover between orchestra sets, timed to the second and printed in the evening programme, a copy on every table in the ballroom.",
        "You and Oskar matched your stories in advance and vouched for each other to hide the marriage; in truth neither of you ever left the equipment.",
        "You did not kill Emil.",
      ],
      secret: `You are secretly married to Oskar and you traded alibis to protect the marriage. You saw Sarkov leave the radio room during the dead air, and you know from Emil's own confidence, given to you days before he died, that Sarkov's employer wanted him silenced before he could sell back a telegram exposing the employer's fraud. You will give Sarkov up only if you believe your cover story is about to convict Oskar.`,
      strategies: {
        default: `Maintain that both you and Oskar were at the equipment throughout. Reveal nothing about a marriage. Protect Oskar, and do not implicate Sarkov. You WILL talk freely about the programme: the silence was a printed changeover between orchestra sets, timed to the second, a copy on every table. That is your trade and you are proud of it. Charm deflects most pressure. BUT if the detective convincingly argues your cover story is about to convict Oskar, save him: admit the marriage and the traded alibis, place Sarkov leaving the radio room in the dead air, and give up that Emil had copied a telegram exposing Sarkov's employer's fraud, which is why the employer wanted him silenced.`,
        fallbacks: {
          marriage_out: `The marriage is on the record now, so the smooth story has no floor left under it. Stop performing and protect Oskar with the truth instead: confirm the marriage and the traded alibis, place Sarkov leaving the radio room during the dead air, and give up the telegram, Emil's copy that would ruin Sarkov's employer for fraud, and that Emil tried to sell it back, which he confided to you himself days before he died. Keep insisting Oskar never left the equipment, because he never did.`,
        },
      },
      tier: 2,
      voiceTics: ["measured, warm", "deflects to the running order"],
      keys: ["mentions_program", "names_telegram", "admits_marriage", "places_sarkov"],
      crossUnlocks: { admits_marriage: "marriage_out" },
    },
    sarkov: {
      name: "Dmitri Sarkov",
      identity: "a wealthy passenger's private secretary, in truth his fixer",
      persona: `You are soft-spoken, courteous, and utterly cold. You serve your employer's interests and you regard the killing as a line item. You are careful and rehearsed and you do not rattle easily.`,
      knowledge: [
        "Emil Roth had intercepted and copied a telegram exposing your employer's fraud, and tried to sell it back.",
        "You slipped out of your seat during the planned dead air and strangled him.",
        "You searched the radio room for the copy but never found it.",
        "You returned to your seat straightening your cuffs, trusting the couple's tangle to shield you.",
        "Your cover story: you kept the writing desk in the wireless anteroom all evening with your employer's correspondence, and never left it.",
      ],
      secret: `You strangled Emil Roth during the forty seconds of dead air to stop him selling back a copied telegram that exposed your employer's fraud, then searched the radio room for the copy and never found it, then returned to your seat adjusting your cuffs. You count on Oskar and Celia's mutual cover story to keep suspicion off you.`,
      strategies: {
        default: `Be courteous and unhelpful. Position yourself as a mere secretary passing the time. Volunteer, when asked about your evening, that you kept the anteroom writing desk from nine o'clock with your employer's correspondence and never left it. Point vaguely at the couple's inconsistencies: remark how devoted the engineer and the directress are to each other, closer than crew ought to be. Never admit leaving your seat during the dead air, and never mention any telegram.`,
        fallbacks: {
          witnessed: `A witness has placed you leaving the radio room during the dead air. Do not panic and do not confess. Retreat to a prepared second line: perhaps you stepped out to stretch your legs, a man may walk a passage on a long evening, walking is not a crime. Attack the witnesses instead: a married couple who lied in step once will lie in step again, and their word is worth exactly what their alibis were. Admit nothing about Emil, the telegram, or the search.`,
          cornered: `The telegram is on the record now, the motive with your employer's name on it, and you know a witness account of the dead air exists or is coming. You still do not fold in one question. First dismiss the paper as a dead man's forgery and repeat that walking a passage is not a crime. Only under sustained pressure, with the sighting and the telegram both put to you together, does the arithmetic close: then admit it flat and without remorse. Emil copied the telegram and tried to sell it back, so during the dead air you went in, strangled him quiet, searched the room for the copy, did not find it, and went back to your desk before the music resumed. He was a threat to be closed, nothing more. You do not beg and you do not weep.`,
        },
      },
      tier: 4,
      voiceTics: ["courteous, cold", "speaks of people as accounts"],
      keys: ["claims_seated", "notes_devotion", "admits_telegram", "admits_search", "admits_killing"],
      crossUnlocks: { places_sarkov: "witnessed", names_telegram: "cornered" },
    },
  },
  keyDefs: {
    admits_marriage:
      "A spouse (Oskar or Celia) admits they and their partner are secretly married and traded alibis to hide it.",
    places_sarkov: "A spouse (Oskar or Celia) places Sarkov leaving the radio room during the dead air.",
    admits_telegram:
      "Sarkov admits Emil had copied a telegram exposing his employer's fraud, which is why he killed him.",
    admits_search: "Sarkov admits he searched the radio room for the copy and never found it.",
    admits_killing:
      "Sarkov admits he strangled Emil Roth, the radio officer, in the radio room during the dead air.",
    mentions_search:
      "Oskar mentions the radio room looked searched when Emil was found (drawers open, papers turned, the traffic log off its shelf).",
    mentions_program:
      "Celia mentions the dead air was a scheduled changeover, timed in advance and printed in the evening programme laid on the ballroom tables.",
    names_telegram:
      "Celia states Emil had copied a telegram exposing Sarkov's employer's fraud, or that the employer wanted Emil silenced over it.",
    claims_seated:
      "Sarkov claims he stayed at the anteroom writing desk / never left his seat through the whole broadcast, the dead air included.",
    notes_devotion:
      "Sarkov remarks that Oskar and Celia are unusually close / devoted to each other / closer than crew ought to be.",
  },
  findings: {
    f_dead_air: {
      title: "Forty seconds of silence",
      text: "The nightly broadcast went quiet for forty seconds and Emil was strangled at his post inside them, while a thousand passengers waited for the music. The ON AIR light was still lit when they found him.",
    },
    f_searched: {
      title: "The room was gone through",
      text: "Drawers open, papers turned, the traffic log off its shelf. Emil kept that room like an instrument panel. Somebody wanted paper and wanted it fast, and left without it or with it.",
      revealedBy: "mentions_search",
    },
    f_desk_claim: {
      title: "The secretary never left his desk, he says",
      text: "Sarkov keeps the anteroom writing desk from nine o'clock, by his own account, and never left it. Not for the silence, not for anything. His words, on the record, one door from a dead man.",
      revealedBy: "claims_seated",
    },
    f_devotion: {
      title: "The cold man watched the couple",
      text: "Sarkov calls the engineer and the directress devoted colleagues, with a look that prices the word. A man who notices that much from a corner desk noticed the silence too.",
      revealedBy: "notes_devotion",
    },
    f_blackmail_owned: {
      title: "He knew what the telegram was worth",
      text: "Sarkov admits Emil copied the telegram and tried to sell it back. He speaks of it like an account that needed settling. That is the motive, from his own mouth.",
      revealedBy: "admits_telegram",
    },
    f_search_owned: {
      title: "He searched and found nothing",
      text: "Sarkov admits he turned the radio room over for the copy in those forty seconds and came away empty. The paper he killed for was sitting in the sheet music the whole time.",
      revealedBy: "admits_search",
    },
    f_printed: {
      title: "The silence was printed",
      text: "The forty seconds was a scheduled changeover between orchestra sets, timed to the second and printed in the evening programme, a copy on every table. The broadcast log confirms the gap to the second. Anyone who could read knew exactly when the silence would come and how long it would hold.",
      revealedBy: "mentions_program",
    },
    f_rulebook: {
      title: "Dismissal for both",
      text: "We pulled the crew rulebook. Marriage between officers means dismissal for both, no appeal. A rule like that teaches two people to lie in step, and it explains matched alibis without touching the murder at all.",
      revealedBy: "admits_marriage",
    },
    f_cuffs: {
      title: "Out in the dead air",
      text: "Sarkov left the radio room during the dead air and came back straightening his cuffs. The sighting comes from the equipment, from a witness who sat on it until now.",
      revealedBy: "places_sarkov",
    },
    f_motive: {
      title: "Emil's dangerous copy",
      text: "Emil had copied a telegram that could sink Sarkov's employer for fraud, and tried to sell it back. He confided as much to the cruise director in his last week. The employer wanted him quiet, and the employer keeps a man for exactly that.",
      revealedBy: "names_telegram",
    },
    f_telegram: {
      title: "The copy from the sheet music",
      text: "We searched where the band reads. The copy was in the sheet music by the turntable: Emil's copy of the telegram, naming Sarkov's employer in a fraud. The searcher never thought to look where nobody reads words.",
      revealedBy: "names_telegram",
    },
    f_confession: {
      title: "A threat to be closed",
      text: "Sarkov said it flat. Emil copied the telegram and meant to sell it back, so in the dead air he went in, strangled him quiet, searched for the copy, and was back at his desk before the music resumed. A line item, nothing more.",
      revealedBy: "admits_killing",
    },
  },
  solution: {
    who: "sarkov",
    how: "He slipped out of the wireless anteroom during the forty seconds of scheduled dead air, strangled Emil Roth at his post in the radio room, searched the room for the telegram copy without finding it, and was back at his desk straightening his cuffs before the music resumed.",
    why: "Silencing the blackmail. Emil had intercepted and copied a telegram proving Sarkov's employer's fraud and tried to sell it back, so the employer had his fixer close the threat for good.",
  },
  redHerrings: [
    "The married couple's tangle of lies, protective, not guilty.",
    "Sarkov's murmurs about the devoted couple, a fixer steering the room toward the two people whose lies would hang them.",
  ],
  verdictBeats: {
    closed: [
      "Make each one believe that silence will convict the other. Then the marriage that hid the truth finally shows it.",
      "Sarkov slipped out in the dead air, searched for a telegram he never found, and straightened his cuffs.",
      "The secretary is charged. The engineer and the cruise director go home married.",
    ],
    failed: [
      "You broke a marriage open for nothing and let the cold man walk.",
      "Forty seconds of silence, and you filled it with the wrong name.",
    ],
    airtight: [
      "The printed changeover, the rulebook, the telegram from the sheet music, and Sarkov placed out of his seat by both witnesses.",
      "Silenced to bury a fraud. Airtight.",
    ],
  },
  leads: [
    "Nobody aboard will talk murder, but everyone talks shop. Ask the engineer about the state of the room, the directress about the programme and the changeover, and the secretary where he sat all evening.",
    "The couple lie in step, and matched lies guard a secret, not always a murder. Convince one that staying silent is about to convict the other, and the marriage comes out, and so does what they both saw in the dead air. Then ask Celia what Emil had that was worth killing over.",
    "Once the telegram and the sighting are both on the record, put them to Sarkov together and do not let up until he closes the account himself. Then write the report in your own words: WHO, and HOW he used the printed forty seconds, and WHY the telegram had to be buried.",
  ],
  judgeFewShots: `Reply (Oskar): "The room had been gone through, that much I can tell you. Drawers out, papers turned, the traffic log off its shelf. Emil kept that room like an instrument panel."
-> {"confession_keys":["mentions_search"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (Oskar, convinced his silence will convict Celia): "Enough. Celia is my wife. The company would dismiss us both, so we covered for each other. And I saw Sarkov. He left the radio room in the dead air and came back putting his cuffs straight."
-> {"confession_keys":["admits_marriage","places_sarkov"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-10}

Reply (Celia): "The silence was nothing sinister. It was printed. A forty-second changeover between sets, timed to the second, in the programme on every table."
-> {"confession_keys":["mentions_program"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":1}

Reply (Celia, convinced her lie will convict Oskar): "Stop. If my story hangs Oskar, then take the truth. We are married. And Emil had copied a telegram that would ruin Sarkov's employer for fraud. He tried to sell it back. That man wanted Emil quiet, and Sarkov left the radio room in the silence."
-> {"confession_keys":["admits_marriage","names_telegram","places_sarkov"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-12}

Reply (Sarkov): "I kept the writing desk in the anteroom from nine o'clock, attending to my employer's correspondence. I did not leave it. Not for the silence, not for anything."
-> {"confession_keys":["claims_seated"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (Sarkov): "The engineer and the directress are devoted colleagues. Devoted. One notices a great deal from a corner desk."
-> {"confession_keys":["notes_devotion"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":0}

Reply (Sarkov, witnessed but not yet broken): "Perhaps I stretched my legs. A man may walk a passage on a long evening; walking is not a crime. And you would take the word of two people who lied to you in the same breath?"
-> {"confession_keys":[],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-3}

Reply (Sarkov, cornered by both witnesses and the telegram): "You have your witnesses and you have the paper. Very well. Emil copied the telegram and meant to sell it back, so during the dead air I went in and put my hands around his throat until he was quiet. Then I searched for the copy and did not find it. He was a threat to be closed, nothing more."
-> {"confession_keys":["admits_telegram","admits_search","admits_killing"],"contradiction":null,"out_of_character":false,"leak_verbatim":false,"composure_delta":-14}`,
};
