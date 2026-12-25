import * as T from "three";
// Radii, vertical thickness, assembled centre, tint. World units follow the 768px reference.
export const parts = [
  [126, 39, 20, 0xd47e32],
  [136, 39, 56, 0x592313],
  [127, 25, 74, 0xf7b42a],
  [137, 47, 98, 0x562318],
  [126, 28, 113, 0xf6ac21],
  [137, 24, 127, 0x837126],
  [144, 35, 143, 0xf4e0bd],
  [140, 33, 154, 0xcc2b0c],
  [124, 19, 164, 0xac1907],
  [175, 65, 179, 0x658617],
  [128, 82, 232, 0xcf792b],
];
// Rounded solids with front-projected ingredient skins and opaque cores.
export function ingredient(
  r: number,
  h: number,
  crown: boolean,
  leaf: boolean,
) {
  const profile = Array.from({ length: 33 }, (_, k) => {
    const a = (Math.PI * k) / 32;
    return new T.Vector2(
      r * Math.pow(Math.sin(a), crown && k > 16 ? 0.94 : 0.32),
      -h * 0.5 * Math.cos(a),
    );
  });
  const g = new T.LatheGeometry(profile, 96);
  const { position: p, uv } = g.attributes;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      a = Math.atan2(x, z);
    const wave = Math.sin(11 * a) + 0.5 * Math.sin(23 * a);
    const s = 1 + wave * (leaf ? 0.038 : 0.008);
    uv.setXY(i, 0.5 + x / (2 * r), 0.5 + p.getY(i) / h);
    p.setXYZ(
      i,
      x * s,
      p.getY(i) + (wave * (leaf ? 5 : 1) * Math.hypot(x, z)) / r,
      z * s,
    );
  }
  g.computeVertexNormals();
  return g;
}

export function transform(progress: number, i: number) {
  const t = Math.max(0, Math.min(1, progress - i)),
    fall = (1 - t) ** 2;
  return { visible: t > 0, y: parts[i][2] + 510 * fall, fall };
}
