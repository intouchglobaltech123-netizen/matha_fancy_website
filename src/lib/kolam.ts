/**
 * A sikku kolam, worked out the way it is drawn at the door: lay a diamond of dots, then let one
 * line weave between them, crossing where two dots meet and looping back at the edge.
 */
type Point = readonly [number, number];
export type Kolam = { dots: Point[]; lines: string[]; size: number };

const SIDES: readonly Point[] = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const opposite = (side: number) => (side + 2) % 4;
const n2 = (value: number) => Math.round(value * 100) / 100;

/** A smooth closed line through every point. */
function thread(points: Point[]) {
  const at = (i: number) => points[(i + points.length) % points.length], pull = 0.2;
  const curves = points.map((p, i) => {
    const next = at(i + 1), before = at(i - 1), after = at(i + 2);
    return `C${n2(p[0] + (next[0] - before[0]) * pull)} ${n2(p[1] + (next[1] - before[1]) * pull)} ${n2(next[0] - (after[0] - p[0]) * pull)} ${n2(next[1] - (after[1] - p[1]) * pull)} ${n2(next[0])} ${n2(next[1])}`;
  });
  return `M${n2(points[0][0])} ${n2(points[0][1])}${curves.join("")}`;
}

export function sikkuKolam(reach: number, gap = 100): Kolam {
  const dots: Point[] = [];
  for (let y = -reach; y <= reach; y++) for (let x = -reach; x <= reach; x++) if (Math.abs(x) + Math.abs(y) <= reach) dots.push([x, y]);
  const has = (x: number, y: number) => Math.abs(x) + Math.abs(y) <= reach;
  const used = new Set<string>(), lines: string[] = [];
  const stretch = (x: number, y: number, a: number, b: number) => `${x},${y},${Math.min(a, b)}${Math.max(a, b)}`;

  for (const [startX, startY] of dots) for (let side = 0; side < 4; side++) {
    let [x, y] = [startX, startY], from = side, to = (side + 1) % 4;
    if (used.has(stretch(x, y, from, to))) continue;
    const points: Point[] = [];
    while (!used.has(stretch(x, y, from, to))) {
      used.add(stretch(x, y, from, to));
      const [dx, dy] = SIDES[to], crosses = has(x + dx, y + dy), out = crosses ? 0.5 : 0.66;
      points.push([(x + dx * out) * gap, (y + dy * out) * gap]);
      // Cross into the next dot's square, or loop back round this one. The slant never changes.
      const turned = opposite(from);
      if (crosses) { x += dx; y += dy; from = opposite(to); } else from = to;
      to = turned;
    }
    lines.push(thread(points));
  }
  return { dots: dots.map(([x, y]) => [x * gap, y * gap]), lines, size: (reach + 0.8) * gap * 2 };
}

/** A full screen with an eight-petalled hole in it, as a clip-path. `open` runs 0 to 1. */
export function lotusCurtain(width: number, height: number, open: number) {
  const radius = open * Math.hypot(width, height) * 0.72, points: string[] = [];
  for (let i = 0; i < 144; i++) {
    const angle = (i / 144) * Math.PI * 2, petal = 0.74 + 0.26 * Math.sqrt(Math.abs(Math.cos(4 * angle + open * 1.2)));
    points.push(`${(width / 2 + Math.cos(angle) * radius * petal).toFixed(1)} ${(height / 2 + Math.sin(angle) * radius * petal).toFixed(1)}`);
  }
  return `path(evenodd, "M0 0H${width}V${height}H0ZM${points.join("L")}Z")`;
}
