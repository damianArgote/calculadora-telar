/**
 * Warp calculation for a rigid-heddle loom (telar María), following Susy D'Ippolito
 * (Mariposa Dorada). Source of every rule: docs/01-conocimiento-susy.md.
 * Pure functions: no Angular, no I/O. The UI never calculates on its own.
 */

/** Extra width per side: "siempre calculamos un centímetro de más de cada lado". */
export const SIDE_MARGIN_CM = 1;

/** Waste: 30 cm "ni más ni menos"; 40 cm for large pieces or pieces in parts. */
export const WASTE_CM = { standard: 30, large: 40 } as const;

/** Teeth counted over a span of the comb. Susy counts her own: 112 teeth in 82 cm. */
export interface CombDensity {
  readonly teeth: number;
  readonly spanCm: number;
}

/** Nominal combs ("de 15", "de 30", "de 50": teeth in 20 cm). Starting values only. */
export const COMB_PRESETS = {
  wood: { teeth: 15, spanCm: 20 },
  standard: { teeth: 30, spanCm: 20 },
  fine: { teeth: 50, spanCm: 20 },
} as const satisfies Record<string, CombDensity>;

export interface WarpInput {
  readonly widthCm: number;
  readonly lengthCm: number;
  readonly fringeCm: number;
  readonly wasteCm: number;
  readonly comb: CombDensity;
}

export interface WarpResult {
  /** Desired width plus one centimetre per side. */
  readonly realWidthCm: number;
  /** Teeth that fit from the centre mark to each edge. */
  readonly teethPerSide: number;
  /** Strands to cut: one per tooth, on both sides of the centre. */
  readonly strands: number;
  /** Each strand goes through a hole and comes back through a slot, so it is doubled. */
  readonly strandLengthCm: number;
  /** On the warper the strand goes and comes back, so you measure half. */
  readonly warperLengthCm: number;
  /** Total warp yarn. */
  readonly totalLengthCm: number;
}

export interface YarnInput {
  /** Second number of the label: "4/7" means 7000 metres per kilo. */
  readonly metersPerKg: number;
  /** Weight of one skein you can buy [PROPUESTA]. */
  readonly skeinGrams: number;
}

export interface YarnResult {
  readonly grams: number;
  readonly skeins: number;
  readonly leftoverGrams: number;
}

/** Tolerance so exact counts (41 × 112 / 82 = 56) never fall one tooth short. */
const EPSILON = 1e-9;

export function calculateWarp(input: WarpInput): WarpResult {
  requirePositive('widthCm', input.widthCm);
  requirePositive('lengthCm', input.lengthCm);
  requireNonNegative('fringeCm', input.fringeCm);
  requireNonNegative('wasteCm', input.wasteCm);
  requirePositive('comb.teeth', input.comb.teeth);
  requirePositive('comb.spanCm', input.comb.spanCm);

  const realWidthCm = input.widthCm + 2 * SIDE_MARGIN_CM;
  const teethPerCm = input.comb.teeth / input.comb.spanCm;
  const teethPerSide = Math.floor((realWidthCm / 2) * teethPerCm + EPSILON);
  const strands = teethPerSide * 2;
  const strandLengthCm = (input.lengthCm + input.fringeCm + input.wasteCm) * 2;

  return {
    realWidthCm,
    teethPerSide,
    strands,
    strandLengthCm,
    warperLengthCm: strandLengthCm / 2,
    totalLengthCm: strands * strandLengthCm,
  };
}

/** SUSYTIP: warping with N skeins together takes strands ÷ N rounds (112 ÷ 4 = 28). */
export function warpingRounds(strands: number, skeinsTogether: number): number {
  requireNonNegative('strands', strands);
  if (!Number.isInteger(skeinsTogether) || skeinsTogether < 1) {
    throw new RangeError(`skeinsTogether must be a whole number of at least 1, got ${skeinsTogether}`);
  }
  return Math.ceil(strands / skeinsTogether);
}

/** grams = metres ÷ (metres per kilo) × 1000; whole skeins to buy [PROPUESTA], with the leftover. */
export function yarnNeeded(meters: number, yarn: YarnInput): YarnResult {
  requireNonNegative('meters', meters);
  requirePositive('metersPerKg', yarn.metersPerKg);
  requirePositive('skeinGrams', yarn.skeinGrams);

  const grams = (meters / yarn.metersPerKg) * 1000;
  const skeins = Math.ceil(grams / yarn.skeinGrams - EPSILON);
  return { grams, skeins, leftoverGrams: skeins * yarn.skeinGrams - grams };
}

function requirePositive(name: string, value: number): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive number, got ${value}`);
  }
}

function requireNonNegative(name: string, value: number): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be zero or more, got ${value}`);
  }
}
