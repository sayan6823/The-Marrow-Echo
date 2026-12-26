window.MindReader = window.MindReader || {};

window.MindReader.WorldData = {
  width: 2400,
  height: 1680,
  spawn: { x: 430, y: 410 },

  districts: [
    {
      id: 'blackfriars',
      name: "BLACKFRIAR'S SQUARE",
      sub: 'Crime Scene I · Clocktower & Gaslight Row',
      x: 0, y: 0, w: 1200, h: 840
    },
    {
      id: 'velvet_alley',
      name: 'VELVET ALLEY & COPPER KETTLE',
      sub: 'Gaslit Pubs, Theatre Row & Gilded Secrets',
      x: 1200, y: 0, w: 1200, h: 840
    },
    {
      id: 'st_judes',
      name: "ST. JUDE'S CHARNEL & APOTHECARY",
      sub: 'Crime Scene II · Mortuary Gates & Laudanum Fog',
      x: 0, y: 840, w: 1200, h: 840
    },
    {
      id: 'dockside',
      name: 'THAMES DOCKSIDE & BRASS FOUNDRY',
      sub: 'Crime Scene III · River Fog & The Hidden Sanctum',
      x: 1200, y: 840, w: 1200, h: 840
    }
  ],

  // Solid Victorian/Edwardian London buildings & walls
  buildings: [
    // Perimeter border walls (thin invisible bounds handled via clamp too)
    // Blackfriar's Clocktower & Tenements
    {
      id: 'clocktower',
      x: 120, y: 95, w: 230, h: 210,
      roofColor: '#1b202e', wallColor: '#2c282b', trimColor: '#7b6343',
      windowGlow: '#f2b45c', sign: 'BLACKFRIAR SPIRE', isTower: true
    },
    {
      id: 'tenement_north',
      x: 420, y: 85, w: 340, h: 175,
      roofColor: '#171c28', wallColor: '#312627', trimColor: '#69543c',
      windowGlow: '#e39e4c', sign: 'YARD ANNEX'
    },
    {
      id: 'print_shop',
      x: 840, y: 110, w: 260, h: 185,
      roofColor: '#1a1f2b', wallColor: '#282c36', trimColor: '#687382',
      windowGlow: '#9ec4e8', sign: 'LONDON CHRONICLE'
    },
    // Blackfriar's lower block
    {
      id: 'courthouse_wall',
      x: 110, y: 510, w: 240, h: 195,
      roofColor: '#161a24', wallColor: '#2a262c', trimColor: '#6a5b4a',
      windowGlow: '#d49a52', sign: 'MAGISTRATE ROW'
    },
    {
      id: 'gasworks_shed',
      x: 780, y: 520, w: 250, h: 180,
      roofColor: '#191d24', wallColor: '#2b2422', trimColor: '#73573d',
      windowGlow: '#eb8d44', sign: 'GASWORKS DEPOT'
    },

    // Velvet Alley & Copper Kettle (Wolf-Among-Us neon-noir amber/magenta windows)
    {
      id: 'copper_kettle',
      x: 1350, y: 120, w: 360, h: 220,
      roofColor: '#211524', wallColor: '#331d27', trimColor: '#9c5a6c',
      windowGlow: '#ff6e9c', sign: 'THE COPPER KETTLE', accentLamp: '#ff6b9d'
    },
    {
      id: 'lyceum_annex',
      x: 1810, y: 110, w: 410, h: 210,
      roofColor: '#1d1626', wallColor: '#2a2133', trimColor: '#9c7d4b',
      windowGlow: '#f2b866', sign: 'LYCEUM OPERA HOUSE'
    },
    {
      id: 'ashworth_townhouse',
      x: 1840, y: 490, w: 380, h: 220,
      roofColor: '#141923', wallColor: '#232834', trimColor: '#b59257',
      windowGlow: '#ffd085', sign: 'ASHWORTH MANOR'
    },
    {
      id: 'velvet_pawnshop',
      x: 1340, y: 515, w: 270, h: 185,
      roofColor: '#1b1824', wallColor: '#2d232b', trimColor: '#7f5e53',
      windowGlow: '#e87d92', sign: 'CURIOS & PAWN'
    },

    // St. Jude's Charnel & Apothecary Row
    {
      id: 'apothecary',
      x: 140, y: 950, w: 310, h: 205,
      roofColor: '#132122', wallColor: '#202e2c', trimColor: '#568075',
      windowGlow: '#5ce0a8', sign: 'VANCE APOTHECARY', accentLamp: '#5ce0a8'
    },
    {
      id: 'st_judes_charnel',
      x: 610, y: 930, w: 390, h: 235,
      roofColor: '#131620', wallColor: '#232630', trimColor: '#6f7785',
      windowGlow: '#9fb8d4', sign: "ST. JUDE'S CHARNEL"
    },
    {
      id: 'asylum_ruin',
      x: 150, y: 1350, w: 420, h: 210,
      roofColor: '#12131a', wallColor: '#211f24', trimColor: '#594e54',
      windowGlow: '#824658', sign: 'OLD ASYLUM GATE (1889)'
    },
    {
      id: 'bell_yard',
      x: 740, y: 1365, w: 290, h: 185,
      roofColor: '#181a24', wallColor: '#2b282b', trimColor: '#75634d',
      windowGlow: '#d99c52', sign: 'BELLFOUNDER COURT'
    },

    // Thames Dockside & Brass Foundry
    {
      id: 'slaughter_yard',
      x: 1310, y: 960, w: 320, h: 195,
      roofColor: '#1d1418', wallColor: '#2e1d20', trimColor: '#824848',
      windowGlow: '#e85d68', sign: 'ROOK & SONS ABATTOIR'
    },
    {
      id: 'brass_foundry',
      x: 1790, y: 940, w: 420, h: 230,
      roofColor: '#1d1a16', wallColor: '#2b241d', trimColor: '#b58745',
      windowGlow: '#ff9d3b', sign: 'THE BRASS FOUNDRY', accentLamp: '#ff9d3b'
    },
    {
      id: 'dock_warehouse',
      x: 1330, y: 1290, w: 280, h: 145,
      roofColor: '#141920', wallColor: '#222730', trimColor: '#5f6875',
      windowGlow: '#7ca3c4', sign: 'PIER 7 BONDED'
    }
  ],

  // Thames Riverfront water zone along bottom-right
  waterZones: [
    { x: 1200, y: 1485, w: 1200, h: 195 }
  ],

  // Cobblestone road bands for visual richness
  roads: [
    // Main horizontal boulevard
    { x: 40, y: 345, w: 2320, h: 125 },
    // Lower horizontal street
    { x: 40, y: 1200, w: 2320, h: 115 },
    // Vertical avenues
    { x: 480, y: 60, w: 115, h: 1540 },
    { x: 1135, y: 60, w: 130, h: 1540 },
    { x: 1680, y: 60, w: 115, h: 1410 }
  ],

  // Gaslight streetlamps
  lamps: [
    { x: 390, y: 330, color: '#f4b358', radius: 225 },
    { x: 640, y: 330, color: '#f4b358', radius: 210 },
    { x: 1090, y: 330, color: '#f4b358', radius: 210 },
    { x: 1490, y: 350, color: '#ff709d', radius: 235 },
    { x: 1780, y: 345, color: '#f4b358', radius: 215 },
    { x: 2150, y: 345, color: '#ffd085', radius: 215 },
    { x: 470, y: 760, color: '#8ab4d8', radius: 205 },
    { x: 1130, y: 780, color: '#f4b358', radius: 210 },
    { x: 1675, y: 775, color: '#f4b358', radius: 210 },
    { x: 330, y: 1185, color: '#5ce0a8', radius: 225 },
    { x: 760, y: 1185, color: '#8bb8e0', radius: 235 },
    { x: 1140, y: 1185, color: '#f4b358', radius: 210 },
    { x: 1490, y: 1185, color: '#e85d68', radius: 225 },
    { x: 1970, y: 1185, color: '#ff9d3b', radius: 245 },
    { x: 1720, y: 1455, color: '#cf525e', radius: 210 }
  ],

  puddles: [
    { x: 520, y: 410, rx: 46, ry: 18 },
    { x: 960, y: 395, rx: 52, ry: 20 },
    { x: 1520, y: 405, rx: 58, ry: 22 },
    { x: 540, y: 845, rx: 44, ry: 17 },
    { x: 520, y: 1255, rx: 60, ry: 22 },
    { x: 1190, y: 1245, rx: 48, ry: 19 },
    { x: 1880, y: 1260, rx: 62, ry: 24 }
  ],

  // Physical Crime Scenes & Inspectable Clues (0 Sanity cost!)
  hotspots: [
    {
      id: 'crime_scene_1',
      x: 535, y: 455,
      label: 'Body of Thomas Finch (Crime Scene I)',
      kind: 'corpse',
      clueId: 'clue_broken_watch',
      district: 'blackfriars'
    },
    {
      id: 'hotspot_ash_ticket',
      x: 1645, y: 415,
      label: 'Bloodied Opera Ticket',
      kind: 'clue',
      clueId: 'clue_opera_ticket',
      district: 'velvet_alley'
    },
    {
      id: 'crime_scene_2',
      x: 790, y: 1215,
      label: 'Evelyn Vance Chalk Outline (Crime Scene II)',
      kind: 'corpse',
      clueId: 'clue_tuning_fork',
      district: 'st_judes'
    },
    {
      id: 'hotspot_laudanum',
      x: 310, y: 1210,
      label: 'Discarded Arsenic Laudanum Phial',
      kind: 'clue',
      clueId: 'clue_laudanum',
      district: 'st_judes'
    },
    {
      id: 'hotspot_asylum_plaque',
      x: 365, y: 1590,
      label: 'Charred 1889 Asylum Roster',
      kind: 'clue',
      clueId: 'clue_asylum_roster',
      district: 'st_judes'
    },
    {
      id: 'crime_scene_3',
      x: 1630, y: 1385,
      label: 'Pier 7 Murder Scene (Crime Scene III)',
      kind: 'corpse',
      clueId: 'clue_planted_cleaver',
      district: 'dockside'
    },
    {
      id: 'hotspot_foundry_ledger',
      x: 2015, y: 1215,
      label: 'Brass Foundry Resonator Blueprint',
      kind: 'clue',
      clueId: 'clue_foundry_blueprint',
      district: 'dockside'
    }
  ]
};
