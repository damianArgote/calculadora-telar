import { WASTE_CM } from './engine/warp';

/** A starting project, with the numbers Susy uses in her videos. */
export interface ProjectPreset {
  readonly id: string;
  readonly name: string;
  readonly widthCm: number;
  readonly lengthCm: number;
  readonly fringeCm: number;
  readonly wasteCm: number;
}

export const PROJECT_PRESETS: readonly ProjectPreset[] = [
  // Muestra: "ancho 30 cm, largo 50 (rodillo a rodillo), sin flecos, desperdicio 30".
  { id: 'muestra', name: 'Muestra', widthCm: 30, lengthCm: 50, fringeCm: 0, wasteCm: WASTE_CM.standard },
  // Bufanda: "largo 180, flecos 15, desperdicio 30". Width 20 cm is a starting value, not from Susy [PROPUESTA].
  { id: 'bufanda', name: 'Bufanda', widthCm: 20, lengthCm: 180, fringeCm: 15, wasteCm: WASTE_CM.standard },
  // Ruana corta: "ancho 80; largo 120, flecos 20, desperdicio 40".
  { id: 'ruana', name: 'Ruana corta', widthCm: 80, lengthCm: 120, fringeCm: 20, wasteCm: WASTE_CM.large },
];
