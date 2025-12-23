
export type GameMode = 'SOLO' | 'PVP';

export interface Player {
  id: number;
  name: string;
  color: string;
  position: number; // 1 to 100
  isAI: boolean;
  avatar?: string; // Base64 string or URL
}

export interface SnakeLadderMap {
  [key: number]: number;
}

export interface Coords {
  x: number;
  y: number;
}
