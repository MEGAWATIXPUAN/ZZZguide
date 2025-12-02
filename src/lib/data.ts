import type { Character, Equipment, SavedBuild } from './types';

export const characters: Character[] = [
  {
    id: 'c001',
    slug: 'anby-demara',
    name: 'Anby Demara',
    rarity: 'S',
    faction: 'Cunning Hares',
    role: 'Attack',
    description: 'A mysterious and efficient young girl who is a member of the Cunning Hares. She is calm, collected, and incredibly strong, with a past shrouded in secrecy.',
    baseStats: {
      'HP': 1020,
      'ATK': 320,
      'DEF': 410,
      'CRIT Rate': 5,
      'CRIT DMG': 50,
      'Impact': 80,
      'Anomaly Mastery': 20,
    },
    skills: [
      { name: 'Swift Strike', description: 'Performs up to 5 rapid strikes.' },
      { name: 'Thunderous Execution', description: 'An electric-infused dash attack that breaks enemy guards.' },
    ],
    imageId: 'anby-portrait',
  },
  {
    id: 'c002',
    slug: 'nicole-demara',
    name: 'Nicole Demara',
    rarity: 'S',
    faction: 'Cunning Hares',
    role: 'Support',
    description: 'The cunning and resourceful leader of the Cunning Hares. She is an expert in technology and information warfare, always staying one step ahead of her enemies.',
    baseStats: {
      'HP': 980,
      'ATK': 280,
      'DEF': 380,
      'CRIT Rate': 5,
      'CRIT DMG': 50,
      'Impact': 60,
      'Anomaly Mastery': 50,
    },
    skills: [
      { name: 'Data Storm', description: 'Deploys a drone that creates a field which debuffs enemies.' },
      { name: 'Ether EMP', description: 'Unleashes an electromagnetic pulse, stunning all enemies in a wide area.' },
    ],
    imageId: 'nicole-portrait',
  },
  {
    id: 'c003',
    slug: 'billy-kid',
    name: 'Billy Kid',
    rarity: 'A',
    faction: 'Cunning Hares',
    role: 'Attack',
    description: 'A carefree and flashy cyborg gunslinger. He loves showing off his skills and has a strong sense of justice, even if his methods are a bit unorthodox.',
    baseStats: {
      'HP': 950,
      'ATK': 340,
      'DEF': 350,
      'CRIT Rate': 10,
      'CRIT DMG': 60,
      'Impact': 90,
      'Anomaly Mastery': 10,
    },
    skills: [
      { name: 'Stardust Bullets', description: 'Fires a volley of high-speed projectiles from his dual pistols.' },
      { name: 'Final Duet', description: 'A powerful charged shot that ricochets between targets.' },
    ],
    imageId: 'billy-portrait',
  },
   {
    id: 'c004',
    slug: 'soldier-11',
    name: 'Soldier 11',
    rarity: 'S',
    faction: 'Obols Squad',
    role: 'Defense',
    description: 'A combat-hardened supersoldier with exceptional discipline. Her true identity is unknown, and she operates solely based on her mission objectives.',
    baseStats: {
      'HP': 1200,
      'ATK': 290,
      'DEF': 550,
      'CRIT Rate': 5,
      'CRIT DMG': 50,
      'Impact': 75,
      'Anomaly Mastery': 15,
    },
    skills: [
      { name: 'Guardian Form', description: 'Enters a defensive stance, blocking incoming damage and counter-attacking.' },
      { name: 'Aegis Blast', description: 'After absorbing damage, unleashes a powerful shockwave.' },
    ],
    imageId: 'soldier11-portrait',
  },
   {
    id: 'c005',
    slug: 'rina',
    name: 'Rina',
    rarity: 'A',
    faction: 'Victoria Housekeeping',
    role: 'Support',
    description: 'A gentle and caring combat maid from Victoria Housekeeping Co. She excels at providing support and controlling the battlefield with her unique abilities.',
    baseStats: {
      'HP': 1050,
      'ATK': 250,
      'DEF': 420,
      'CRIT Rate': 5,
      'CRIT DMG': 50,
      'Impact': 50,
      'Anomaly Mastery': 60,
    },
    skills: [
        { name: 'Cleansing Wind', description: 'Creates a gust of wind that cleanses allies of debuffs and provides a small heal.' },
        { name: 'Cyclone Servant', description: 'Summons a whirlwind that pulls enemies together.' },
    ],
    imageId: 'rina-portrait',
  },
   {
    id: 'c006',
    slug: 'von-lycaon',
    name: 'Von Lycaon',
    rarity: 'S',
    faction: 'Belobog Heavy Industries',
    role: 'Stun',
    description: 'A calm and rational wolf-like agent with immense strength. He uses his powerful legs and ice abilities to lock down and shatter enemies.',
    baseStats: {
      'HP': 1100,
      'ATK': 310,
      'DEF': 450,
      'CRIT Rate': 5,
      'CRIT DMG': 50,
      'Impact': 120,
      'Anomaly Mastery': 30,
    },
    skills: [
        { name: 'Frost Fang', description: 'A series of powerful kicks infused with frost, dealing high stun damage.' },
        { name: 'Glacial Prison', description: 'Slams the ground, freezing enemies in a large area.' },
    ],
    imageId: 'von-lycaon-portrait',
  }
];

export const equipment: Equipment[] = [
  // W-Engines
  { id: 'we001', name: 'Thunderclap Engine', type: 'W-Engine', rarity: 'S', bonuses: [{ stat: 'ATK', value: 20, isPercentage: true }, { stat: 'CRIT DMG', value: 40, isPercentage: true }], description: 'Increases damage against enemies affected by electric anomalies.', imageId: 'w-engine-placeholder' },
  { id: 'we002', name: 'Guardian Core', type: 'W-Engine', rarity: 'S', bonuses: [{ stat: 'DEF', value: 30, isPercentage: true }, { stat: 'HP', value: 15, isPercentage: true }], description: 'Greatly increases survivability and generates a shield on taking lethal damage.', imageId: 'w-engine-placeholder' },
  { id: 'we003', name: 'Tactical Module', type: 'W-Engine', rarity: 'A', bonuses: [{ stat: 'Anomaly Mastery', value: 80, isPercentage: false }], description: 'Boosts the effectiveness of all elemental damage and effects.', imageId: 'w-engine-placeholder' },
  
  // Disk Drives
  { id: 'dd001', name: 'Woodpecker Electro', type: 'Disk Drive', rarity: 'S', bonuses: [{ stat: 'CRIT Rate', value: 12, isPercentage: true }], description: 'Set(2): Increases Electric DMG. Set(4): Chain attacks have a chance to call a lightning strike.', imageId: 'disk-drive-placeholder' },
  { id: 'dd002', name: 'Freedom Blues', type: 'Disk Drive', rarity: 'S', bonuses: [{ stat: 'ATK', value: 15, isPercentage: true }], description: 'Set(2): Increases ATK. Set(4): Using an ultimate skill boosts the entire team\'s ATK.', imageId: 'disk-drive-placeholder' },
  { id: 'dd003', name: 'Riot So-1', type: 'Disk Drive', rarity: 'A', bonuses: [{ stat: 'Impact', value: 20, isPercentage: true }], description: 'Set(2): Increases Impact. Set(4): Increases damage against stunned enemies.', imageId: 'disk-drive-placeholder' },
  { id: 'dd004', name: 'Hormone Punk', type: 'Disk Drive', rarity: 'A', bonuses: [{ stat: 'HP', value: 15, isPercentage: true }], description: 'Set(2): Increases max HP. Set(4): When hit, increases DEF for a short period.', imageId: 'disk-drive-placeholder' },
];

export const savedBuilds: SavedBuild[] = [
    {
        id: 'build001',
        name: 'Anby - Max Crit',
        characterId: 'c001',
        wEngineId: 'we001',
        diskDriveIds: ['dd001', 'dd001', 'dd002', 'dd002', 'dd001', 'dd001'],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    },
    {
        id: 'build002',
        name: 'Billy\'s Glass Cannon',
        characterId: 'c003',
        wEngineId: 'we001',
        diskDriveIds: ['dd002', 'dd002', 'dd002', 'dd002', 'dd001', 'dd001'],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    }
];
