export type Stat = 'HP' | 'ATK' | 'DEF' | 'CRIT Rate' | 'CRIT DMG' | 'Impact' | 'Anomaly Mastery';

export interface StatBonus {
  stat: Stat;
  value: number;
  isPercentage: boolean;
}

export interface Equipment {
  id: string;
  name: string;
  type: 'W-Engine' | 'Disk Drive';
  rarity: 'A' | 'S';
  bonuses: StatBonus[];
  description: string;
  imageId: string;
}

export interface CharacterSkill {
  name: string;
  description: string;
}

export interface Character {
  id: string;
  slug: string;
  name: string;
  rarity: 'A' | 'S';
  faction: string;
  role: 'Attack' | 'Stun' | 'Support' | 'Defense' | 'Anomaly';
  description: string;
  baseStats: Record<Stat, number>;
  skills: CharacterSkill[];
  imageId: string;
}

export interface SavedBuild {
  id: string;
  name: string;
  characterId: string;
  wEngineId: string | null;
  diskDriveIds: (string | null)[];
  createdAt: string;
}
