type Vec = [number, number, number];
type Pose = [yaw: number, pitch: number];

export const RADIUS = 400;
export const ORBITS = 7;
export const REST: Pose = [0, 0.3];

const planes = Array.from({ length: ORBITS }, (_, n) => {
  const tilt = 0.16 + (0.68 * ((n * 3) % ORBITS)) / (ORBITS - 1);
  const turn = (n * Math.PI) / ORBITS + 0.35;
  return {
    u: [Math.cos(turn), Math.sin(turn), 0] as Vec,
    w: [-Math.sin(turn) * tilt, Math.cos(turn) * tilt, Math.sqrt(1 - tilt * tilt)] as Vec,
  };
});

const posed = ([x, y, z]: Vec, [yaw, pitch]: Pose): Vec => {
  const depth = z * Math.cos(yaw) - x * Math.sin(yaw);
  return [
    x * Math.cos(yaw) + z * Math.sin(yaw),
    y * Math.cos(pitch) - depth * Math.sin(pitch),
    y * Math.sin(pitch) + depth * Math.cos(pitch),
  ];
};

// 0 when the orbit is seen edge-on, 1 when it is a full circle.
const openness = (n: number, pose: Pose) => {
  const u = posed(planes[n].u, pose);
  const w = posed(planes[n].w, pose);
  return Math.abs(u[0] * w[1] - u[1] * w[0]);
};

const round = (value: number) => Math.round(value * 10) / 10;

/** Front and back half of one great circle, plus the point that marks it. */
export function orbit(n: number, pose: Pose) {
  const u = posed(planes[n].u, pose);
  const w = posed(planes[n].w, pose);
  const nearest = Math.atan2(w[2], u[2]);
  const at = (angle: number) =>
    [0, 1].map((k) => round((u[k] * Math.cos(angle) + w[k] * Math.sin(angle)) * RADIUS));
  const [ax, ay] = at(nearest - Math.PI / 2);
  const [bx, by] = at(nearest + Math.PI / 2);
  const [mx, my] = at(nearest);
  const sweep = (bx - ax) * (my - ay) - (by - ay) * (mx - ax) < 0 ? 1 : 0;
  const lean = round((Math.atan2(by - ay, bx - ax) * 180) / Math.PI);
  const arc = (side: number) =>
    `M${ax} ${ay}A${RADIUS} ${round(openness(n, pose) * RADIUS)} ${lean} 0 ${side} ${bx} ${by}`;
  const [x, y] = at(nearest + (n % 2 ? 0.8 : -0.8));
  return { front: arc(sweep), back: arc(1 - sweep), x, y };
}

/** Where the sphere stops for each unit: its orbit clears the mark, the others are not flattened into sticks. */
export const stops = planes.map((_, n) => {
  const miss = (pose: Pose) =>
    3 * Math.abs(openness(n, pose) - 0.54) +
    planes.reduce((sum, _, m) => sum + Math.max(0, 0.16 - openness(m, pose)), 0) +
    Math.abs(pose[1]) / 10;
  const poses = Array.from({ length: 29 * 29 }, (_, k): Pose => [
    (n + 1) * 0.5 + ((k % 29) - 14) / 28,
    (Math.floor(k / 29) - 14) / 20,
  ]);
  return poses.reduce((best, pose) => (miss(pose) < miss(best) ? pose : best));
});
