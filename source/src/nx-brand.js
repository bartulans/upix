// Nordix X: the three original vectors of the mark (Figma "Nordix Copy", group 169:56, 83 x 83), geometry untouched.
export const NX_BOX = 83;
export const NX_RED = { fill: '#C60C32', d: 'M61.831 75.2363L75.3307 75.2377L75.3293 61.738L65.8484 52.257L61.1079 47.5165L47.6107 61.0145L52.3522 65.7546L61.831 75.2363Z' };
export const NX_YELLOW = { fill: '#FFCB00', d: 'M20.249 6.89105L6.74935 6.88966L6.75075 20.3894L16.2317 29.8703L20.9722 34.6108L34.4705 21.1125L29.73 16.372L20.249 6.89105Z' };
export const NX_BAR = 'M75.3295 20.3895L75.3309 6.88979L61.8312 6.89119L6.7682 61.6729L6.7682 75.1712L20.2665 75.1712L75.3295 20.3895Z';
export const NX_NAVY = '#14345C';

// The six modules of the original Pattern slide (Figma 251:1546, "Pattern", 1920 x 1080): vectors 251:2231-2236 with
// their transforms applied, in slide coordinates; shapes and places exact. Grid of that slide: 40 px squares and a
// 45 degree diagonal every 80 px, #EDEDED, 1.6 px. The 2026 edition (invitation 614:19) sets the same colours on a
// dark base (#191919) in blend modes: a blue band #6BA5F0 > #084BA3 in colour dodge, red and blue in linear dodge.
export const NX_MODS = [
  ['#016aa6', 'M602.6 522L602.6 279.8L362.6 279.8L120.4 522L120.4 762.1L359.2 762.1Z'],
  ['#c60c32', 'M920.8 361L920.8 320.9L880.6 320.9L800.1 400.3L800.1 441.5L841.3 441.5Z'],
  ['#ffcb00', 'M841 760.2L841 640.5L721.8 640.5L600.9 761.4L600.9 880.6L720.5 880.6Z'],
  ['#016aa6', 'M1279.9 479.7L1160.2 600.3L1160.2 479.7Z'],
  ['#ffcb00', 'M1601.1 560.7L1362.1 321.1L1601.1 321.1Z'],
  ['#c60c32', 'M1400.7 800.2L1480.2 720.1L1480.2 800.2Z'],
];
// portrait stages: the same modules moved on the grid (multiples of 40), no reshaping
export const NX_MODS_PORT = [[440, -440], [200, -640], [480, -400], [-40, 600], [-680, 880], [-160, 560]];
export const NX_GRID = (() => {
  let d = '';
  for (let x = -1200; x <= 3200; x += 40) d += `M${x} -1800V2900`;
  for (let y = -1800; y <= 2900; y += 40) d += `M-1200 ${y}H3200`;
  for (let c = -2880 - 1200; c <= 4100 + 1200; c += 80) d += `M-1200 ${-1200 + c}L3200 ${3200 + c}`;
  return d;
})();
