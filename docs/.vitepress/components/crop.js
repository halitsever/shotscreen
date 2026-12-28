/** Crop geometry in image pixels. A box is { x, y, w, h }, always whole pixels inside the image. */

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

/** The box between two corners, in any drag direction. ratio is width / height, or 0 for free. */
export function boxFrom(a, b, image, ratio = 0) {
  const ax = clamp(Math.round(a.x), 0, image.w);
  const ay = clamp(Math.round(a.y), 0, image.h);
  const right = b.x >= ax;
  const down = b.y >= ay;
  let w = Math.abs(clamp(Math.round(b.x), 0, image.w) - ax);
  let h = Math.abs(clamp(Math.round(b.y), 0, image.h) - ay);
  if (ratio) {
    const roomW = right ? image.w - ax : ax;
    const roomH = down ? image.h - ay : ay;
    w = Math.min(Math.max(w, h * ratio), roomW, roomH * ratio);
    h = Math.round(w / ratio);
    w = Math.round(w);
  }
  return { x: right ? ax : ax - w, y: down ? ay : ay - h, w, h };
}

export function move(box, dx, dy, image) {
  return { ...box, x: clamp(Math.round(box.x + dx), 0, image.w - box.w), y: clamp(Math.round(box.y + dy), 0, image.h - box.h) };
}

/** The largest centred box of a ratio. */
export function centred(image, ratio) {
  const w = Math.max(1, Math.round(Math.min(image.w, image.h * ratio)));
  const h = Math.max(1, Math.min(image.h, Math.round(w / ratio)));
  return { x: Math.floor((image.w - w) / 2), y: Math.floor((image.h - h) / 2), w, h };
}

/** Which part of the box a point grabs: a corner such as "tl", "in", or "" outside. */
export function grab(box, p, reach) {
  if (!box) return "";
  const near = (a, b) => Math.abs(a - b) <= reach;
  const x = near(p.x, box.x) ? "l" : near(p.x, box.x + box.w) ? "r" : "";
  const y = near(p.y, box.y) ? "t" : near(p.y, box.y + box.h) ? "b" : "";
  if (x && y) return y + x;
  return p.x > box.x && p.x < box.x + box.w && p.y > box.y && p.y < box.y + box.h ? "in" : "";
}

/** The smallest box around a drawn line. */
export function around(points, image) {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const x = clamp(Math.floor(Math.min(...xs)), 0, image.w);
  const y = clamp(Math.floor(Math.min(...ys)), 0, image.h);
  return { x, y, w: clamp(Math.ceil(Math.max(...xs)), 0, image.w) - x, h: clamp(Math.ceil(Math.max(...ys)), 0, image.h) - y };
}
