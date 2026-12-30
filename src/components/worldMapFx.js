import { DOT_COLS, DOT_ROWS } from '../data/worldDots';

// Everything that moves on the home page map, drawn on one <canvas> between the land and the routes:
// the light sweep, the pulses along the routes, the rings and flares around the markers.
// The land and the markers stay as still SVG, so the browser does not redraw thousands of dots every frame.

// Light sweep: time for the beam to cross the visible map, pause between crossings, beam width (map units)
const SWEEP_MS = 3800;
const SWEEP_GAP_MS = 2400;
const BAND = 240;
export const FX_START = -2600; // the first sweep waits until the routes have finished drawing
const COMET_DELAY_MS = 1400;
const TAU = Math.PI * 2;

const easeInOut = (p) => (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2);
const easeOut = (p) => 1 - (1 - p) ** 2;

/** One path per column of land dots, so only the columns inside the beam are drawn. */
export function landColumns(mapWidth) {
  const cell = mapWidth / DOT_COLS;
  return Array.from({ length: DOT_COLS }, (_, c) => {
    const path = new Path2D();
    const x = (c + 0.5) * cell;
    DOT_ROWS.forEach((row, r) => {
      if (row[c] !== '1') return;
      path.moveTo(x, (r + 0.5) * cell);
      path.lineTo(x + 0.01, (r + 0.5) * cell);
    });
    return { x, path };
  });
}

function ring(ctx, x, y, radius, scale, alpha, filled) {
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1.5 * scale;
  ctx.beginPath();
  ctx.arc(x, y, radius * scale, 0, TAU);
  if (filled) ctx.fill();
  ctx.stroke();
}

function flare(ctx, x, y, radius, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.35, 'rgba(155,212,255,0.6)');
  g.addColorStop(1, 'rgba(92,179,255,0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

/**
 * Draw one frame.
 * `clock` is the animation time in ms (starts at FX_START, stands still while paused);
 * `vb` is the visible part of the map [x, y, width, height]; `region` dims every other region.
 */
export function drawFx(ctx, { clock, vb, routes, hq, columns, region, font }) {
  const { width, height } = ctx.canvas;
  const [vx, vy, vw, vh] = vb;
  const k = width / vw;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, width, height);
  ctx.setTransform(k, 0, 0, k, -vx * k, -vy * k);
  const elapsed = clock - FX_START;
  const isOn = (r) => region === 'all' || r.region === region;

  const cycle = clock < 0 ? Infinity : clock % (SWEEP_MS + SWEEP_GAP_MS);
  const sweeping = cycle < SWEEP_MS;
  const beam = sweeping ? vx - BAND + (cycle / SWEEP_MS) * (vw + 2 * BAND) : -Infinity;
  const glowAt = (x) => (sweeping ? Math.max(0, 1 - Math.abs(beam - x) / (BAND / 2)) : 0);

  if (sweeping) {
    // The band of light, fading out towards the top and bottom
    const g = ctx.createLinearGradient(beam - BAND / 2, 0, beam + BAND / 2, 0);
    g.addColorStop(0, 'rgba(92,179,255,0)');
    g.addColorStop(0.5, 'rgba(124,196,255,0.16)');
    g.addColorStop(1, 'rgba(92,179,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(beam - BAND / 2, vy, BAND, vh);
    const fade = ctx.createLinearGradient(0, vy, 0, vy + vh);
    fade.addColorStop(0, '#000');
    fade.addColorStop(0.25, 'rgba(0,0,0,0)');
    fade.addColorStop(0.75, 'rgba(0,0,0,0)');
    fade.addColorStop(1, '#000');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = fade;
    ctx.fillRect(beam - BAND / 2, vy, BAND, vh);
    ctx.globalCompositeOperation = 'source-over';

    // Land dots lit by the beam
    ctx.strokeStyle = '#d6ecff';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    columns.forEach((c) => {
      const glow = glowAt(c.x);
      if (glow <= 0.02) return;
      ctx.globalAlpha = glow;
      ctx.stroke(c.path);
    });
  }

  // Rings around the markers and the head office
  ctx.strokeStyle = '#5cb3ff';
  routes.forEach((r) => {
    const t = elapsed - r.i * 140;
    if (t < 0) return;
    const p = easeOut((t % 2600) / 2600);
    ring(ctx, r.x, r.y, 9, 0.5 + 1.9 * p, 0.9 * (1 - p) * (isOn(r) ? 1 : 0.25), false);
  });
  ctx.fillStyle = 'rgba(92,179,255,0.25)';
  [0, 1500].forEach((delay) => {
    if (elapsed < delay) return;
    const p = easeOut(((elapsed - delay) % 3000) / 3000);
    ring(ctx, hq[0], hq[1], 10, 0.6 + 3.6 * p, 0.9 * (1 - p), true);
  });

  // Markers flare as the beam passes; Tenaro offices also show the name
  const hqGlow = glowAt(hq[0]);
  if (hqGlow > 0) flare(ctx, hq[0], hq[1], 34 * (0.5 + hqGlow * 0.9), hqGlow);
  routes.forEach((r) => {
    const glow = glowAt(r.x);
    if (glow <= 0) return;
    const office = r.kind === 'office';
    const dim = isOn(r) ? 1 : 0.25;
    flare(ctx, r.x, r.y, 22 * (0.5 + glow * (office ? 0.9 : 0.6)), glow * (office ? 1 : 0.55) * dim);
    if (!office) return;
    ctx.globalAlpha = glow * dim;
    ctx.font = font;
    ctx.letterSpacing = '1.9px';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.shadowColor = '#1f6fd1';
    ctx.shadowBlur = 8;
    ctx.fillText('TENARO', r.x, r.y - 14);
    ctx.shadowBlur = 0;
  });

  // Pulses travelling along the routes
  routes.forEach((r) => {
    const t = elapsed - COMET_DELAY_MS - r.i * 140;
    if (t < 0 || !isOn(r)) return;
    const duration = 2600 + (r.i % 4) * 450;
    const p = easeInOut((t % duration) / duration);
    const q = 1 - p;
    const [cx, cy] = r.bend;
    const x = q * q * hq[0] + 2 * q * p * cx + p * p * r.x;
    const y = q * q * hq[1] + 2 * q * p * cy + p * p * r.y;
    ctx.fillStyle = '#5cb3ff';
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, TAU);
    ctx.fill();
  });
}
