import {
  COMB_PRESETS,
  WASTE_CM,
  calculateWarp,
  warpingRounds,
  yarnNeeded,
} from './warp';

describe('calculateWarp (Susy D\'Ippolito formulas)', () => {
  it('muestra: 40 strands of 1.60 m, 80 cm on the warper (comb counted 40 teeth in 32 cm)', () => {
    const r = calculateWarp({
      widthCm: 30,
      lengthCm: 50,
      fringeCm: 0,
      wasteCm: WASTE_CM.standard,
      comb: { teeth: 40, spanCm: 32 },
    });
    expect(r.realWidthCm).toBe(32);
    expect(r.teethPerSide).toBe(20);
    expect(r.strands).toBe(40);
    expect(r.strandLengthCm).toBe(160);
    expect(r.warperLengthCm).toBe(80);
    expect(warpingRounds(r.strands, 2)).toBe(20);
  });

  it('bufanda: strand of 4.50 m (225 x 2)', () => {
    const r = calculateWarp({
      widthCm: 20,
      lengthCm: 180,
      fringeCm: 15,
      wasteCm: WASTE_CM.standard,
      comb: COMB_PRESETS.standard,
    });
    expect(r.strandLengthCm).toBe(450);
    expect(r.warperLengthCm).toBe(225);
  });

  it('ruana corta: 80 -> 82, 112 strands of 3.60 m, 1.80 m on the warper, 28 rounds with 4 skeins', () => {
    const r = calculateWarp({
      widthCm: 80,
      lengthCm: 120,
      fringeCm: 20,
      wasteCm: WASTE_CM.large,
      comb: { teeth: 112, spanCm: 82 },
    });
    expect(r.realWidthCm).toBe(82);
    expect(r.teethPerSide).toBe(56);
    expect(r.strands).toBe(112);
    expect(r.strandLengthCm).toBe(360);
    expect(r.warperLengthCm).toBe(180);
    expect(r.totalLengthCm).toBe(112 * 360);
    expect(warpingRounds(r.strands, 4)).toBe(28);
  });

  it('counts only the teeth that fit on each side of the centre', () => {
    // 41 cm per side x 1.5 teeth/cm = 61.5 -> 61 teeth fit -> 122 strands
    const r = calculateWarp({
      widthCm: 80,
      lengthCm: 120,
      fringeCm: 20,
      wasteCm: 40,
      comb: COMB_PRESETS.standard,
    });
    expect(r.teethPerSide).toBe(61);
    expect(r.strands).toBe(122);
  });

  it('exposes the comb presets as teeth in 20 cm', () => {
    expect(COMB_PRESETS.wood).toEqual({ teeth: 15, spanCm: 20 });
    expect(COMB_PRESETS.standard).toEqual({ teeth: 30, spanCm: 20 });
    expect(COMB_PRESETS.fine).toEqual({ teeth: 50, spanCm: 20 });
    expect(WASTE_CM).toEqual({ standard: 30, large: 40 });
  });

  it.each([
    ['widthCm', 0],
    ['lengthCm', -1],
    ['fringeCm', -1],
    ['wasteCm', Number.NaN],
  ] as const)('rejects invalid %s = %s', (field, value) => {
    const input = {
      widthCm: 30,
      lengthCm: 50,
      fringeCm: 0,
      wasteCm: 30,
      comb: COMB_PRESETS.standard,
      [field]: value,
    };
    expect(() => calculateWarp(input)).toThrow(RangeError);
  });

  it('rejects an invalid comb count', () => {
    const base = { widthCm: 30, lengthCm: 50, fringeCm: 0, wasteCm: 30 };
    expect(() => calculateWarp({ ...base, comb: { teeth: 0, spanCm: 20 } })).toThrow(RangeError);
    expect(() => calculateWarp({ ...base, comb: { teeth: 30, spanCm: 0 } })).toThrow(RangeError);
  });
});

describe('warpingRounds', () => {
  it('rounds up when strands do not divide evenly', () => {
    expect(warpingRounds(41, 2)).toBe(21);
  });
  it('rejects fewer than one skein or a fraction', () => {
    expect(() => warpingRounds(40, 0)).toThrow(RangeError);
    expect(() => warpingRounds(40, 1.5)).toThrow(RangeError);
  });
});

describe('yarnNeeded', () => {
  it('converts metres to grams with the label metres per kilo (4/7 = 7000 m/kg)', () => {
    const r = yarnNeeded(112 * 3.6, { metersPerKg: 7000, skeinGrams: 100 });
    expect(r.grams).toBeCloseTo(57.6, 5);
    expect(r.skeins).toBe(1);
    expect(r.leftoverGrams).toBeCloseTo(42.4, 5);
  });
  it('buys whole skeins', () => {
    const r = yarnNeeded(1400, { metersPerKg: 7000, skeinGrams: 100 });
    expect(r.grams).toBeCloseTo(200, 5);
    expect(r.skeins).toBe(2);
    expect(r.leftoverGrams).toBeCloseTo(0, 5);
  });
  it('rejects invalid yarn data', () => {
    expect(() => yarnNeeded(100, { metersPerKg: 0, skeinGrams: 100 })).toThrow(RangeError);
    expect(() => yarnNeeded(100, { metersPerKg: 7000, skeinGrams: 0 })).toThrow(RangeError);
    expect(() => yarnNeeded(-1, { metersPerKg: 7000, skeinGrams: 100 })).toThrow(RangeError);
  });
});
