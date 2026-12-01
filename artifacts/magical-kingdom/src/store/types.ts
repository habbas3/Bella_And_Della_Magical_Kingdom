export type Girl = 'bella' | 'della';
export type Player = Girl | 'sister';
export type Level = 'little' | 'big';

export interface Princess {
  skin: string;
  hairColor: string;
  hairStyle: string;
  dress: string;
  dressColor: string;
  crown: string;
  accessory: string;
}

export interface GirlState {
  stars: number;
  princess: Princess;
  created: boolean;
}

export type AnimalKind = 'bunny' | 'kitten' | 'puppy' | 'unicorn' | 'duckling' | 'dragon';

export interface Pet {
  id: string;
  kind: AnimalKind;
  name: string;
  hunger: number; // 0..100 full
  clean: number;
  happy: number;
  updatedAt: number;
  adoptedBy: Player;
}

export interface Artwork {
  id: string;
  dataUrl: string;
  by: Player;
  at: number;
}

export interface Placed {
  id: string;
  item: string;
  x: number; // percent
  y: number;
}

export interface Routine {
  id: string;
  label: string;
  icon: string;
  timer?: number; // seconds
}

export interface Settings {
  muted: boolean;
  narration: boolean;
  level: Record<Girl, Level>;
  restMinutes: number; // 0 = off
}

export interface GameState {
  version: 1;
  player: Player | null;
  girls: Record<Girl, GirlState>;
  shared: number;
  pets: Pet[];
  gallery: Artwork[];
  castle: Placed[];
  routines: Routine[];
  missionDay: string;
  missionsDone: Record<Girl, string[]>;
  storiesDone: string[];
  settings: Settings;
  daddyMessage: string;
}
