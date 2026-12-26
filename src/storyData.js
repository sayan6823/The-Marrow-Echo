window.MindReader = window.MindReader || {};

window.MindReader.StoryData = {
  prologue: {
    kicker: 'PROLOGUE · NOVEMBER 11, 1894 · 11:58 PM',
    title: 'The Eleventh Chime on Blackfriar’s Cobbles',
    paragraphs: [
      'A cold drizzle slicks the cobblestones of Old London, turning gaslight into smeared gold across the gutters. Six months ago, Scotland Yard stripped your badge after you refused to bury a peer’s scandal. Now you take the cases the Yard wants forgotten.',
      'Tonight, a blind street violinist—Thomas Finch—lies propped upright beneath the Blackfriar’s spire. His throat is unmarked, his eyes are wide in frozen terror, and a heavy brass tuning fork rests beside his collar. His silver pocket watch is smashed dead at 11:42.',
      'Ever since you handled an antique brass resonator in a Whitechapel pawnshop three days ago, a dull, electric pressure has throbbed behind your eyes. As the church bell strikes midnight, a terrified lamplighter stumbles out of the fog toward the corpse.',
      'Investigate the body beneath the lamp, then speak to Barnaby Cole—the lamplighter trembling by the spire.'
    ],
    cta: 'STEP INTO THE FOG'
  },

  clues: {
    clue_broken_watch: {
      id: 'clue_broken_watch',
      title: "Finch's Smashed Pocket Watch",
      source: "Crime Scene I — Blackfriar's Square",
      tag: 'PHYSICAL · 11:42 PM',
      summary: 'A cheap silver watch crushed by a blunt brass cylinder. The hands are jammed at 11:42—yet the corpse was still warm at midnight. Someone intentionally stopped the time.'
    },
    clue_hush_silver: {
      id: 'clue_hush_silver',
      title: 'Mint-Stamped Hush Sovereign',
      source: 'Barnaby Cole (Interrogation / Mind Dive)',
      tag: 'TESTIMONY · BRIBE',
      summary: 'Barnaby saw a tall man in a rubberized surgical mackintosh flee toward St. Jude’s. The stranger threw a freshly minted sovereign into Barnaby’s palm to buy his silence.'
    },
    clue_scapegoat_memo: {
      id: 'clue_scapegoat_memo',
      title: "Pike's Closed-Case Directive",
      source: 'Inspector Gareth Pike',
      tag: 'SCOTLAND YARD · COVER-UP',
      summary: 'Pike already has arrest papers drafted for dockside enforcer Silas Rook—dated three hours BEFORE Pier 7’s murder was even reported. Someone fed Pike false certainty.'
    },
    clue_opera_ticket: {
      id: 'clue_opera_ticket',
      title: 'Bloodied Lyceum Box Ticket',
      source: 'Velvet Alley Cobblestones',
      tag: 'PHYSICAL · BOX 4',
      summary: 'A torn crimson ticket to Box 4 at the Lyceum Opera House, stained with iron-rich blood and faint traces of hospital-grade carbolic soap.'
    },
    clue_tuning_fork: {
      id: 'clue_tuning_fork',
      title: 'Stamped Brass Tuning Fork (432 Hz)',
      source: "Crime Scene II — St. Jude's Charnel",
      tag: 'MURDER WEAPON · ACOUSTICS',
      summary: 'Found beside Evelyn Vance’s chalk outline. The tangs bear an engraved foundry serial: "BF-89-N.G."—custom-cast at the Thames Brass Foundry.'
    },
    clue_laudanum: {
      id: 'clue_laudanum',
      title: 'Arsenic-Spiked Laudanum Phial',
      source: "Apothecary Row Gutter",
      tag: 'FORENSIC · POISON',
      summary: 'One of Clara Vance’s green glass bottles, altered with white arsenic. The cork smells faintly of sweet almonds and mortuary formalin.'
    },
    clue_asylum_roster: {
      id: 'clue_asylum_roster',
      title: 'Charred 1889 St. Jude’s Asylum Roster',
      source: 'Old Asylum Gate Ruins',
      tag: 'ARCHIVE · THE MOTIVE',
      summary: 'Lists three surviving witnesses of the 1889 fire: Thomas Finch, Evelyn Vance, and dock clerk Arthur Milligan. Beneath the attending physician column is one blackened signature: Dr. Nathaniel Graves, funded by Lord J. Ashworth.'
    },
    clue_ashworth_ledger: {
      id: 'clue_ashworth_ledger',
      title: "Ashworth's Secret Indemnity Deed",
      source: 'Lord Julian Ashworth',
      tag: 'FINANCE · BLACKMAIL',
      summary: 'Ashworth funded Dr. Graves’s acoustic-shock experiments in 1889, then paid to burn the records. Recently, Graves stopped taking payments—claiming he was "finishing the chord."'
    },
    clue_planted_cleaver: {
      id: 'clue_planted_cleaver',
      title: 'Clean Abattoir Cleaver at Pier 7',
      source: 'Crime Scene III — Thames Dockside',
      tag: 'FORENSIC · FRAME JOB',
      summary: 'Silas Rook’s butcher cleaver lies beside Pier 7’s victim—yet the victim died from acute acoustic-cranial trauma and stopped heart, not a blade. The cleaver was deliberately planted.'
    },
    clue_foundry_blueprint: {
      id: 'clue_foundry_blueprint',
      title: 'Harmonic Chamber Blueprint ("N.G.")',
      source: 'The Brass Foundry Doorstep',
      tag: 'DECISIVE · SMOKING GUN',
      summary: 'Sketched in Dr. Graves’s exact surgical calligraphy: a brass resonance chamber built to amplify 432 Hz shockwaves—and induce psychic fractures in human subjects. Notes margin: "Mercer shows latent reception. Test continues."'
    }
  },

  traits: {
    paranoid_vigilance: {
      id: 'paranoid_vigilance',
      name: 'Paranoid Vigilance',
      source: 'Barnaby Cole',
      sanityCost: 12,
      color: '#e5b869',
      shortDesc: 'Every shadow hides a watcher; every coin has blood on its edge.',
      effectDesc: 'Arthur hears phantom footsteps behind him and suspects every ally of taking bribes. Unlocks suspicious confrontation lines.',
      innerVoice: 'Don’t trust their hands. Watch their pockets. Everyone in London is paid to look away.'
    },
    ruthless_expediency: {
      id: 'ruthless_expediency',
      name: 'Ruthless Expediency',
      source: 'Inspector Gareth Pike',
      sanityCost: 15,
      color: '#d87a56',
      shortDesc: 'Truth is slower than a rope. Close the file; let the crowd cheer.',
      effectDesc: 'Arthur grows impatient with nuance and begins viewing suspects as chess pieces to sacrifice.',
      innerVoice: 'Why bleed for clean proof when a signature and a gallows settle the streets tonight?'
    },
    compulsive_guilt: {
      id: 'compulsive_guilt',
      name: 'Compulsive Guilt',
      source: 'Clara Vance',
      sanityCost: 15,
      color: '#6ec4a7',
      shortDesc: 'You carry graves that aren’t yours, apologizing to ghosts in the fog.',
      effectDesc: 'Arthur’s inner monologue fractures with self-blame, blurring his memory of his own past at the Yard.',
      innerVoice: 'We poisoned them all. Every bottle, every silence—our hands are stained green.'
    },
    predatory_wrath: {
      id: 'predatory_wrath',
      name: 'Predatory Wrath',
      source: 'Silas "The Cleaver" Rook',
      sanityCost: 18,
      color: '#e05563',
      shortDesc: 'Bone remembers iron. When cornered, strike before they breathe.',
      effectDesc: 'Arthur’s posture and dialogue grow violent; polite inquiries can warp into physical intimidation.',
      innerVoice: 'Stop talking to cattle. Pin him to the brick until his ribs confess.'
    },
    aristocratic_cruelty: {
      id: 'aristocratic_cruelty',
      name: 'Aristocratic Cruelty',
      source: 'Lord Julian Ashworth',
      sanityCost: 20,
      color: '#c88cff',
      shortDesc: 'Lesser lives are merely poorly tuned instruments.',
      effectDesc: 'Arthur speaks down to the poor and treats murder victims like broken curios.',
      innerVoice: 'Look at these gutter rats scrambling for pennies. Why shouldn’t an architect prune the chorus?'
    },
    clinical_detachment: {
      id: 'clinical_detachment',
      name: 'Clinical Detachment',
      source: 'Dr. Nathaniel Graves',
      sanityCost: 25,
      color: '#9ad1ff',
      shortDesc: 'Scream, pulse, marrow—merely frequency and flesh.',
      effectDesc: 'You absorb the Horologist’s own cold, inhuman clarity. Empathy dissolves into surgical curiosity.',
      innerVoice: 'Fascinating. Notice how the carotid flutters at 432 cycles. Do not mourn the violin when studying the note.'
    }
  },

  npcs: [
    {
      id: 'barnaby',
      name: 'Barnaby Cole',
      role: 'NIGHT LAMPLIGHTER',
      subtitle: "Blackfriar's Square · Trembling Witness",
      x: 365, y: 410,
      coatColor: '#3a352c', hairColor: '#8d8477', accentColor: '#f0b35e',
      district: 'blackfriars',
      traitId: 'paranoid_vigilance',
      sanityCost: 12,
      awakeningTarget: true,
      mindFragments: [
        '"Keep the pole steady, Barnaby—keep walking, don’t look at the brass fork in his collar..."',
        '"The tall gentleman smelled of hospital soap. His eyes didn’t blink when he tossed the gold coin into my bucket. He whispered: \'Eleven forty-two, lamplighter. Remember the hour.\'"',
        '"They’re watching from the spire! Every window has eyes! If I tell the Yard, I’m next on the cobbles!"'
      ],
      mindGainClue: 'clue_hush_silver',
      startNode: 'root',
      nodes: {
        root: {
          text: '"Keep back, guv’nor! I—I only lit the lamps along Blackfriar’s at half past eleven! I swear on me mother’s grave, blind Tommy was still playing his fiddle when I passed the spire!"',
          options: [
            {
              label: 'Press him gently: "If he was alive at 11:30, who passed you before midnight?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_sighting'
            },
            {
              label: 'Show Finch’s smashed watch: "The hands stopped at 11:42, Barnaby. You were still on this street."',
              tag: 'EVIDENCE',
              requiresClue: 'clue_broken_watch',
              next: 'show_watch'
            },
            {
              label: '[PSYCHIC INTRUSION] Reach out and read Barnaby Cole’s racing mind.',
              tag: 'READ MIND · -12% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_sighting: {
          text: '"Nobody! Just fog and the river wind, sir! Please—a working man can’t afford trouble with gentlemen in fine coats. Leave me to my lamps!" (He clutches his left pocket tightly.)',
          options: [
            {
              label: '"What are you hiding in that coat pocket, Barnaby?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_pocket'
            },
            {
              label: 'Show Finch’s smashed watch: "11:42. That’s twelve minutes after you lit the spire lamp."',
              tag: 'EVIDENCE',
              requiresClue: 'clue_broken_watch',
              next: 'show_watch'
            },
            {
              label: '[PSYCHIC INTRUSION] Tear past his panic and read his mind.',
              tag: 'READ MIND · -12% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_pocket: {
          text: '"Just me tobacco tin, sir! Nothing else!" His jaw locks shut. Without proof of the timeline—or forcing your way into his head—he won’t break.',
          options: [
            {
              label: 'Step back and search the crime scene first.',
              tag: 'LEAVE',
              close: true
            },
            {
              label: '[PSYCHIC INTRUSION] Force open his unspoken memory.',
              tag: 'READ MIND · -12% SANITY',
              isMindRead: true
            }
          ]
        },
        show_watch: {
          text: 'Barnaby’s knees buckle against the iron railing. "Gawd help me... He wore a long rubberized surgeon’s mackintosh! Flung a fresh sovereign at my boots and told me to swear the watch was already broken at 11:42! He headed south toward St. Jude’s Charnel!"',
          giveClue: 'clue_hush_silver',
          options: [
            {
              label: '"Thank you, Barnaby. Get indoors and lock your door."',
              tag: '0 SANITY · HUMANITY PRESERVED',
              close: true
            }
          ]
        }
      }
    },

    {
      id: 'pike',
      name: 'Inspector Gareth Pike',
      role: 'SCOTLAND YARD',
      subtitle: 'Blackfriar’s Barricade · Your Former Rival',
      x: 745, y: 390,
      coatColor: '#1f2b3d', hairColor: '#4c382c', accentColor: '#8ab4d8',
      district: 'blackfriars',
      traitId: 'ruthless_expediency',
      sanityCost: 15,
      mindFragments: [
        '"Let the papers call me the savior of Whitechapel. Three corpses is already two too many for the Home Secretary."',
        '"The warrant for Silas Rook was inked at nine o’clock—before the Pier 7 body was even cold. Dr. Graves assured me Rook’s abattoir cleaver would turn up by the river. Why ask questions when the answer promotes you?"',
        '"Mercer’s snooping around again. If he gets in my way, I’ll throw him in a cell beside Rook."'
      ],
      mindGainClue: 'clue_scapegoat_memo',
      startNode: 'root',
      nodes: {
        root: {
          text: '"Mercer. Shouldn’t you be chasing stray dogs for five shillings a day? Keep your nose out of Scotland Yard’s cordon—we already have our killer pegged."',
          options: [
            {
              label: '"Already? Who are you pinning three ritual murders on, Gareth?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_suspect'
            },
            {
              label: 'Present the clean Abattoir Cleaver & Yard timeline: "Silas Rook is being framed, Pike."',
              tag: 'EVIDENCE',
              requiresClue: 'clue_planted_cleaver',
              next: 'confront_frame'
            },
            {
              label: '[PSYCHIC INTRUSION] Slip inside Pike’s ambitious skull.',
              tag: 'READ MIND · -15% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_suspect: {
          text: '"Silas Rook, the dockside butcher. Violent brute, covered in blood half the week, and we found whispers tying him to Pier 7. Home Office wants a gallows by Friday. Don’t complicate my collar, Arthur."',
          options: [
            {
              label: '"And who whispered Rook’s name in your ear so conveniently?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_tipster'
            },
            {
              label: '[PSYCHIC INTRUSION] Read his mind to see who handed him Rook’s name.',
              tag: 'READ MIND · -15% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_tipster: {
          text: '"Confidential informant. And look at the timestamp on my desk file—wait, why am I explaining procedure to a sacked clerk? Bring me hard proof of another culprit or step aside."',
          options: [
            {
              label: 'Leave Pike to his delusion for now.',
              tag: 'LEAVE',
              close: true
            }
          ]
        },
        confront_frame: {
          text: 'Pike’s jaw tightens as he inspects your forensic notes. "Dammit, Mercer... Dr. Graves himself told me in confidence that the wounds matched a heavy cleaver and told me to pre-draft Rook’s warrant at nine o’clock. If Graves lied to me..." He hands you the pre-dated warrant.',
          giveClue: 'clue_scapegoat_memo',
          options: [
            {
              label: '"Keep your badge clean, Gareth. Don’t arrest Rook until I bring you the real killer."',
              tag: '0 SANITY · ALLY GAINED',
              close: true
            }
          ]
        }
      }
    },

    {
      id: 'ashworth',
      name: 'Lord Julian Ashworth',
      role: 'ARISTOCRAT & PATRON',
      subtitle: 'Velvet Alley · Outside The Copper Kettle',
      x: 1560, y: 425,
      coatColor: '#2c1e33', hairColor: '#cbbba0', accentColor: '#ff709d',
      district: 'velvet_alley',
      traitId: 'aristocratic_cruelty',
      sanityCost: 20,
      mindFragments: [
        '"Filthy little blackmailers. Five years of paying those asylum wrecks to stay silent, and still Finch threatens to sing to the Chronicle."',
        '"I signed the indemnity deed so Graves could clean up our 1889 mistake quietly—not turn London into his macabre symphony hall! The madman refused my last cheque. Said he was \'finishing the chord.\'"',
        '"Look at this tattered detective. Half-cracked already. Let him chase Rook into the Thames."'
      ],
      mindGainClue: 'clue_ashworth_ledger',
      startNode: 'root',
      nodes: {
        root: {
          text: 'Lord Ashworth taps silver ash from a Turkish cigarette, barely glancing at you. "Ah, the disgraced Mr. Mercer. Shouldn’t you be haunting cheaper gutters? Velvet Alley belongs to gentlemen who value discretion."',
          options: [
            {
              label: '"Three people connected to St. Jude’s are dead, my lord. Did you know Thomas Finch?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_finch'
            },
            {
              label: 'Produce the Bloodied Opera Ticket: "Box 4 at the Lyceum. Your private box, Ashworth."',
              tag: 'EVIDENCE',
              requiresClue: 'clue_opera_ticket',
              next: 'confront_ticket'
            },
            {
              label: 'Present the 1889 Asylum Roster: "Your name is right beside Dr. Graves’s on the fire cover-up."',
              tag: 'EVIDENCE',
              requiresClue: 'clue_asylum_roster',
              next: 'confront_roster'
            },
            {
              label: '[PSYCHIC INTRUSION] Crack open Ashworth’s gilded pride.',
              tag: 'READ MIND · -20% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_finch: {
          text: '"A blind street fiddler? Hardly my social circle. Though I do fund charitable institutions—including, once upon a time, St. Jude’s. Pity about that fire in ’89. Terrible tragedy." His smile doesn’t reach his eyes.',
          options: [
            {
              label: 'Step back and gather harder leverage.',
              tag: 'LEAVE',
              close: true
            },
            {
              label: '[PSYCHIC INTRUSION] Dive past his aristocratic mask.',
              tag: 'READ MIND · -20% SANITY',
              isMindRead: true
            }
          ]
        },
        confront_ticket: {
          text: '"My box ticket? Bah—I lent Box 4 to Dr. Graves last Tuesday so he could \'study acoustics from the gallery.\' If there is blood on it, take it up with the Royal Chirurgeon, not me!"',
          options: [
            {
              label: '"And what else did you fund for Dr. Graves, Ashworth?"',
              tag: 'PRESS',
              next: 'ask_finch'
            },
            {
              label: 'Present the 1889 Asylum Roster now.',
              tag: 'EVIDENCE',
              requiresClue: 'clue_asylum_roster',
              next: 'confront_roster'
            }
          ]
        },
        confront_roster: {
          text: 'Color drains from Ashworth’s face. He pulls a folded parchment from his cane-case. "Silence, you hound! Yes, I paid Graves in ’89 to hush up his illegal acoustic-shock trials when the west wing burned. When the survivors began demanding pensions, I asked him to *resolve* it—not butcher them with tuning forks! He refused my final payout—said he was \'finishing the chord.\'"',
          giveClue: 'clue_ashworth_ledger',
          options: [
            {
              label: '"You’ll answer to a magistrate for the cover-up, Ashworth. Stay in London."',
              tag: '0 SANITY · TRUTH EXTRACTED',
              close: true
            }
          ]
        }
      }
    },

    {
      id: 'clara',
      name: 'Clara Vance',
      role: 'APOTHECARY & SISTER',
      subtitle: "Apothecary Row · Evelyn Vance's Sister",
      x: 410, y: 1185,
      coatColor: '#1f3b38', hairColor: '#4e2c26', accentColor: '#5ce0a8',
      district: 'st_judes',
      traitId: 'compulsive_guilt',
      sanityCost: 15,
      mindFragments: [
        '"Evelyn’s hands were still cold when they carried her past my shop... Why did I keep selling the doctor’s sedatives?"',
        '"Dr. Graves ordered fifty phials of belladonna and arsenic-laced laudanum \'for charnel preservation.\' When Evelyn threatened to tell the papers about the 1889 fire, I begged her to keep quiet. My cowardice killed her!"',
        '"I can still hear that brass fork ringing through the fog... a note so low it rattles your teeth."'
      ],
      mindGainClue: 'clue_laudanum',
      startNode: 'root',
      nodes: {
        root: {
          text: 'Clara grips her green wool shawl, her knuckles raw from lye soap. "Are you the Yard’s man? Because if you’re only here to tell me my sister Evelyn died like a stray dog in the mud, save your breath."',
          options: [
            {
              label: '"I’m Arthur Mercer. I want the real killer, Miss Vance. Was Evelyn afraid of someone?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_fear'
            },
            {
              label: 'Show the Arsenic Laudanum Phial: "Your apothecary label, Clara. Who bought this?"',
              tag: 'EVIDENCE',
              requiresClue: 'clue_laudanum',
              next: 'confront_phial'
            },
            {
              label: '[PSYCHIC INTRUSION] Enter Clara Vance’s grief-stricken mind.',
              tag: 'READ MIND · -15% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_fear: {
          text: '"She worked as a seamstress, yes, but years ago she was a nurse’s aide at the old St. Jude’s Asylum before it burned in ’89. Last week she found a charred roster in the ruins and said someone was silencing the survivors."',
          options: [
            {
              label: '"Who ran St. Jude’s before the fire?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_asylum'
            },
            {
              label: '[PSYCHIC INTRUSION] Read her mind for what she blames herself for.',
              tag: 'READ MIND · -15% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_asylum: {
          text: '"Dr. Nathaniel Graves—the very man dissecting bodies in the charnel house across the lane! Go check the ruined asylum gate south of here if you doubt me. I... I can’t say more."',
          options: [
            {
              label: '"Thank you, Clara. Stay off the streets after dark."',
              tag: '0 SANITY',
              close: true
            }
          ]
        },
        confront_phial: {
          text: 'Tears spill over her cheeks. "God forgive me... Dr. Graves ordered my sedative tinctures by the crate, and I suspected he was altering them with arsenic—slowing his victims’ hearts before striking those awful brass tuning forks! I stayed silent to keep my shop open, and it cost me Evelyn!"',
          options: [
            {
              label: '"Your confession will help stop him, Clara. Give me everything on his deliveries."',
              tag: '0 SANITY · KEY TESTIMONY',
              close: true
            }
          ]
        }
      }
    },

    {
      id: 'graves',
      name: 'Dr. Nathaniel Graves',
      role: 'ROYAL CHARNEL CHIRURGEON',
      subtitle: "St. Jude's Charnel · Calm & Unblinking",
      x: 845, y: 1200,
      coatColor: '#1d232b', hairColor: '#b8bec7', accentColor: '#9ad1ff',
      district: 'st_judes',
      traitId: 'clinical_detachment',
      sanityCost: 25,
      mindFragments: [
        '"Observe Mercer’s pupils dilating. Just as predicted—the pawnshop resonator awakened his latent auditory cortex. He hears thoughts as vibration!"',
        '"Three witnesses from ’89 silenced: Finch, Vance, Milligan. Each struck at 432 Hz after sedative-induced bradycardia. Every skull is an instrument waiting for its pitch."',
        '"If Mercer reaches the Brass Foundry alive, he will either become my finest masterpiece—or destroy the chamber before the final resonance!"'
      ],
      mindGainClue: 'clue_foundry_blueprint',
      startNode: 'root',
      nodes: {
        root: {
          text: 'Dr. Graves peels off spotless kid gloves, his voice smooth as scalpel steel. "Ah, Mr. Mercer. You look pale. Headaches? A metallic hum behind the temporal lobe, perhaps? London air can be terribly... resonant."',
          options: [
            {
              label: '"How do you know about my headaches, Doctor?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_headaches'
            },
            {
              label: 'Show the 432 Hz Tuning Fork ("BF-89-N.G."): "Your initials on the murder weapon, Graves."',
              tag: 'EVIDENCE',
              requiresClue: 'clue_tuning_fork',
              next: 'confront_fork'
            },
            {
              label: 'Present the Harmonic Blueprint: "You engineered my mind-reading with your brass chamber!"',
              tag: 'EVIDENCE',
              requiresClue: 'clue_foundry_blueprint',
              next: 'confront_blueprint'
            },
            {
              label: '[PSYCHIC INTRUSION] Plunge into Dr. Graves’s razor-cold mind.',
              tag: 'READ MIND · -25% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_headaches: {
          text: '"Merely a physician’s eye, Arthur. When a mind strains under too many unspoken truths, the skull fractures like crystal. By the way—do look into Silas Rook’s abattoir by the docks. Violent men leave messy echoes."',
          options: [
            {
              label: '"I’ll look where the evidence points, Doctor."',
              tag: '0 SANITY',
              close: true
            },
            {
              label: '[PSYCHIC INTRUSION] Dare to read the surgeon’s own mind.',
              tag: 'READ MIND · -25% SANITY',
              isMindRead: true
            }
          ]
        },
        confront_fork: {
          text: '"My initials? Thousands of acoustic forks were cast in ’89 for asylum therapy, Mr. Mercer. Anyone could have looted one from the ruins—or stolen them from the Brass Foundry across the river." His pulse doesn’t even quicken.',
          options: [
            {
              label: '"Then I’ll inspect the Brass Foundry myself."',
              tag: '0 SANITY',
              close: true
            },
            {
              label: '[PSYCHIC INTRUSION] Tear past his composure!',
              tag: 'READ MIND · -25% SANITY',
              isMindRead: true
            }
          ]
        },
        confront_blueprint: {
          text: 'For the first time, Graves smiles—an eerie, rapturous curve of thin lips. "Bravo, Arthur. You found the chamber schematics. Do you realize what you are? Every mind you’ve cracked tonight proved my thesis: human identity is merely tuned marrow! Come make your accusation to the Yard whenever you wish—let us see how much of *Arthur Mercer* survives the verdict."',
          options: [
            {
              label: '"Your symphony ends tonight, Graves. Use [Accuse (X)] when ready!"',
              tag: 'FINAL SHOWDOWN READY',
              close: true
            }
          ]
        }
      }
    },

    {
      id: 'rook',
      name: 'Silas "The Cleaver" Rook',
      role: 'DOCKSIDE ENFORCER',
      subtitle: 'Thames Dockside · Yard Scapegoat',
      x: 1470, y: 1215,
      coatColor: '#361f22', hairColor: '#231f20', accentColor: '#e85d68',
      district: 'dockside',
      traitId: 'predatory_wrath',
      sanityCost: 18,
      mindFragments: [
        '"Yard coppers sniffing round Pier 7 again... Let ’em come. Nobody touches the orphan boys sleeping in my tannery loft!"',
        '"Some slick bastard in a rubber coat crept out of the Brass Foundry at half eleven—dropped my spare cleaver right beside poor Milligan’s body to hang me for his work!"',
        '"If they put a noose round my neck, I’ll break three jaws before the trapdoor drops!"'
      ],
      mindGainClue: 'clue_planted_cleaver',
      startNode: 'root',
      nodes: {
        root: {
          text: 'Silas Rook towers like a scarred iron bollard, bloodied leather apron tied over heavy wool. "One more step, copper, and I’ll introduce your ribs to the Thames. I’m a butcher, not your bloody phantom."',
          options: [
            {
              label: '"Hold on, Rook. I’m not with Pike. What did you see near Pier 7 tonight?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_pier'
            },
            {
              label: 'Show the Clean Abattoir Cleaver: "Your blade was planted here. Who stole it?"',
              tag: 'EVIDENCE',
              requiresClue: 'clue_planted_cleaver',
              next: 'confront_cleaver'
            },
            {
              label: '[PSYCHIC INTRUSION] Rip through Rook’s rage to see the truth.',
              tag: 'READ MIND · -18% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_pier: {
          text: '"I was hauling hogs till eleven! Then I saw a tall gent in a slick surgical coat lock up the Brass Foundry next door. Next thing I know, Milligan’s stiff by Pier 7 and my spare cleaver’s missing from the hook!"',
          options: [
            {
              label: '"The Brass Foundry? Have you ever seen Dr. Graves there?"',
              tag: 'ASK · 0 SANITY',
              next: 'ask_foundry'
            },
            {
              label: '[PSYCHIC INTRUSION] Verify his memory directly in his mind.',
              tag: 'READ MIND · -18% SANITY',
              isMindRead: true
            }
          ]
        },
        ask_foundry: {
          text: '"Aye—silver-haired sawbones from St. Jude’s! Comes down past midnight when the furnaces are cold, carrying brass rods that hum like angry hornets. Check the Foundry steps—you’ll find his papers!"',
          options: [
            {
              label: '"Stay out of sight until I clear your name, Silas."',
              tag: '0 SANITY',
              close: true
            }
          ]
        },
        confront_cleaver: {
          text: 'Rook snorts, lowering his fists. "Hah! At least one detective in London has eyes. That’s my spare blade—stolen right off my shed hook while the silver-haired doctor from St. Jude’s slipped into the Brass Foundry next door. Check the Foundry doorway!"',
          options: [
            {
              label: '"I will. Keep your head down, Rook."',
              tag: '0 SANITY · INNOCENCE CONFIRMED',
              close: true
            }
          ]
        }
      }
    }
  ],

  accuseMotives: [
    {
      id: 'motive_resonance',
      text: 'Covering up the 1889 St. Jude’s Asylum fire while testing lethal 432 Hz psychic resonance chambers.'
    },
    {
      id: 'motive_blackmail',
      text: 'Silencing blackmailers over stolen Lyceum theatre funds and unpaid gambling debts.'
    },
    {
      id: 'motive_turf',
      text: 'Intimidating dockworkers to seize control of Pier 7 smuggling routes.'
    }
  ]
};
