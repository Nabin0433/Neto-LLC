// Deterministic spherical terrain maps; original procedural artwork, no external assets.
import sharp from "sharp";
import fs from "node:fs/promises";
const W = 1024,
  H = 512;
const fract = (x) => x - Math.floor(x),
  mix = (a, b, t) => a + (b - a) * t;
const hash = (x, y, z) =>
  fract(Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453);
function noise(x, y, z) {
  const a = Math.floor(x),
    b = Math.floor(y),
    c = Math.floor(z);
  let u = fract(x),
    v = fract(y),
    w = fract(z);
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  w = w * w * (3 - 2 * w);
  return mix(
    mix(
      mix(hash(a, b, c), hash(a + 1, b, c), u),
      mix(hash(a, b + 1, c), hash(a + 1, b + 1, c), u),
      v,
    ),
    mix(
      mix(hash(a, b, c + 1), hash(a + 1, b, c + 1), u),
      mix(hash(a, b + 1, c + 1), hash(a + 1, b + 1, c + 1), u),
      v,
    ),
    w,
  );
}
function fbm(x, y, z) {
  let n = 0,
    a = 0.5;
  for (let i = 0; i < 6; i++) {
    n += a * noise(x, y, z);
    x = x * 2.03 + 9.1;
    y = y * 2.03 + 5.7;
    z = z * 2.03 + 3.4;
    a *= 0.5;
  }
  return n;
}
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
await fs.mkdir("public/images/universe", { recursive: true });
for (const [kind, name] of [
  "core",
  "technology",
  "digital",
  "platform",
].entries()) {
  const color = Buffer.alloc(W * H * 3),
    height = Buffer.alloc(W * H);
  const craters = Array.from({ length: 90 }, (_, i) => {
    const a = hash(i, 2, 4) * Math.PI * 2,
      z = hash(i, 3, 8) * 2 - 1,
      r = Math.sqrt(1 - z * z);
    return [r * Math.cos(a), z, r * Math.sin(a), 0.009 + hash(i, 5, 6) * 0.1];
  });
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const theta = (i / W) * Math.PI * 2,
        phi = (j / H) * Math.PI;
      const x = Math.sin(phi) * Math.cos(theta),
        y = Math.cos(phi),
        z = Math.sin(phi) * Math.sin(theta);
      const n = fbm(x * 3 + kind * 7, y * 3, z * 3),
        fine = fbm(x * 48, y * 48, z * 48);
      let h = n,
        rgb;
      if (kind < 2) {
        let pits = 0;
        for (const [cx, cy, cz, rad] of craters) {
          const d = Math.hypot(x - cx, y - cy, z - cz) / rad;
          if (d < 1.35)
            pits +=
              d < 0.85
                ? -0.19 * (1 - d * d)
                : 0.07 * Math.exp(-(((d - 1) * 9) ** 2));
        }
        h = n * 0.75 + pits + fine * 0.4;
        const value = 55 + h * 135;
        rgb =
          kind === 0
            ? [value * 1.02, value, value * 0.98]
            : [value * 0.72, value * 0.85, value * 1.03];
      } else if (kind === 2) {
        const bands =
          Math.sin(y * 38 + n * 17 + Math.sin(x * 8) * 0.6) * 0.5 + 0.5;
        h = bands * 0.3 + fine * 0.08;
        rgb = [
          100 + bands * 73 + fine * 28,
          81 + bands * 57 + fine * 20,
          77 + bands * 55 + fine * 28,
        ];
      } else {
        const land = Math.max(0, (n - 0.48) * 5);
        const clouds = Math.max(0, (fbm(x * 7 + 3, y * 7, z * 7) - 0.56) * 5);
        h = land * 0.35 + fine * 0.1;
        rgb = [
          mix(20, 102, land) + clouds * 120,
          mix(43, 116, land) + clouds * 120,
          mix(52, 85, land) + clouds * 120,
        ];
      }
      const k = j * W + i;
      for (let c = 0; c < 3; c++) color[k * 3 + c] = clamp(rgb[c]);
      height[k] = clamp(h * 255);
    }
  await sharp(color, { raw: { width: W, height: H, channels: 3 } })
    .webp({ quality: 88 })
    .toFile(`public/images/universe/${name}-color.webp`);
  await sharp(height, { raw: { width: W, height: H, channels: 1 } })
    .webp({ quality: 90 })
    .toFile(`public/images/universe/${name}-height.webp`);
  console.log(name);
}
