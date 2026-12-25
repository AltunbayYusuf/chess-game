// Schildert een sterrennacht met losse penseelstreken, geïnspireerd op Van Gogh.
const BLUES = ['#0f2a66', '#17397f', '#1f4c9c', '#2c62b4', '#4a82c8', '#7fabdc', '#b9d3ea'];
const GOLDS = ['#fff6d2', '#ffe58a', '#f6c945', '#dba632'];
const STARS = [[0.07, 0.12, 0.05], [0.27, 0.07, 0.035], [0.5, 0.05, 0.03], [0.73, 0.09, 0.04],
  [0.93, 0.14, 0.09], [0.95, 0.5, 0.035], [0.05, 0.47, 0.035]];
const SWIRLS = [[0.42, 0.34, 0.3, 1], [0.68, 0.46, 0.2, -1]];

// Vaste reeks toevalsgetallen: het schilderij is elke keer hetzelfde.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function paintSky(canvas) {
  const w = canvas.width = Math.min(1600, canvas.clientWidth);
  const h = canvas.height = Math.round(w * (canvas.clientHeight / canvas.clientWidth));
  const ctx = canvas.getContext('2d');
  const random = seeded(1889);
  const unit = Math.min(w, h);
  const pick = (list) => list[Math.floor(random() * list.length)];
  const hill = (x) => h * (0.8 - 0.07 * Math.sin(x / w * 5 + 0.6) - 0.05 * (x / w));

  ctx.fillStyle = BLUES[1];
  ctx.fillRect(0, 0, w, h);
  ctx.lineCap = 'round';

  const stroke = (x, y, angle, length, width, color) => {
    const dx = Math.cos(angle) * length / 2;
    const dy = Math.sin(angle) * length / 2;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x - dx, y - dy);
    ctx.quadraticCurveTo(x + dy * 0.15, y - dx * 0.15, x + dx, y + dy);
    ctx.stroke();
  };

  // De lucht: elke streek volgt de stroming en draait mee rond wervels en sterren.
  const count = Math.min(16000, (w * h) / 70);
  for (let i = 0; i < count; i++) {
    const x = random() * w;
    const y = random() * h * 0.86;
    let vx = 1;
    let vy = 0.35 * Math.sin(x / unit * 5 + y / unit * 3);
    let tone = 1.6 + 1.3 * Math.sin(y / unit * 16 + Math.sin(x / unit * 4) * 2) + random() * 1.4;
    let color = null;
    for (const [sx, sy, size, turn] of SWIRLS) {
      const dx = x - sx * w;
      const dy = y - sy * h;
      const d = Math.hypot(dx, dy) / (size * unit);
      const pull = 5 * Math.exp(-d * d * 2);
      vx += (-dy * turn - dx * 0.25) / (d * size * unit + 1) * pull;
      vy += (dx * turn - dy * 0.25) / (d * size * unit + 1) * pull;
      const band = Math.sin(d * 11 + Math.atan2(dy, dx) * turn);
      tone += Math.exp(-d * d * 1.6) * (1.3 + 2 * band);
    }
    for (const [sx, sy, size] of STARS) {
      const dx = x - sx * w;
      const dy = y - sy * h;
      const d = Math.hypot(dx, dy) / (size * unit);
      if (d > 2.6) continue;
      vx = -dy;
      vy = dx;
      if (d < 0.7) color = GOLDS[Math.floor(random() * 2)];
      else if (d < 1.4) color = pick(GOLDS);
      else color = random() < (2.6 - d) * 0.5 ? pick(['#ffe58a', '#dfeaf2', '#b9d3ea']) : null;
      tone += 1.5;
    }
    color ??= BLUES[Math.max(0, Math.min(6, Math.round(tone)))];
    stroke(x, y, Math.atan2(vy, vx), unit * 0.022 + random() * 10, 2.2 + random() * 2.4, color);
  }

  // Heuvels en dorp.
  ctx.fillStyle = '#0c1f4d';
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 8) ctx.lineTo(x, hill(x));
  ctx.lineTo(w, h);
  ctx.fill();
  for (let i = 0; i < count / 5; i++) {
    const x = random() * w;
    const top = hill(x);
    const y = top + random() * (h - top);
    const slope = Math.atan2(hill(x + 8) - top, 8);
    stroke(x, y, slope + (random() - 0.5) * 0.3, 10 + random() * 14, 2 + random() * 2,
      pick(['#0a1a42', '#122c66', '#1a3b80', '#25508f', '#0e2456']));
  }
  const house = unit * 0.035;
  for (let i = 0; i < 16; i++) {
    const x = w * (0.32 + i * 0.043) + random() * house;
    const y = h * (0.9 + random() * 0.05);
    const high = house * (0.7 + random() * 0.4);
    ctx.fillStyle = pick(['#1c3a78', '#28508f', '#16306a']);
    ctx.fillRect(x, y - high, house, high);
    ctx.fillStyle = '#0a1738';
    ctx.beginPath();
    ctx.moveTo(x - 3, y - high);
    ctx.lineTo(x + house / 2, y - high * 1.7);
    ctx.lineTo(x + house + 3, y - high);
    ctx.fill();
    ctx.fillStyle = pick(GOLDS);
    ctx.fillRect(x + house * 0.35, y - high * 0.65, house * 0.28, high * 0.32);
  }
  const churchX = w * 0.6;
  ctx.fillStyle = '#122a62';
  ctx.fillRect(churchX, h * 0.85, house * 0.7, h * 0.08);
  ctx.beginPath();
  ctx.moveTo(churchX - 2, h * 0.85);
  ctx.lineTo(churchX + house * 0.35, h * 0.72);
  ctx.lineTo(churchX + house * 0.7 + 2, h * 0.85);
  ctx.fill();

  // De cipres links: vlammende, bijna zwarte streken.
  const height = h * 0.62;
  for (let i = 0; i < 1500; i++) {
    const up = random() ** 1.3;
    const half = unit * 0.085 * (1 - up) ** 0.75 * (0.85 + 0.25 * Math.sin(up * 22));
    const side = random() * 2 - 1;
    const x = w * 0.09 + side * half + Math.sin(up * 7) * unit * 0.012;
    stroke(x, h - up * height, -Math.PI / 2 + side * -0.35 + Math.sin(up * 20) * 0.2,
      14 + random() * 20, 2 + random() * 3, pick(['#07122e', '#0a1a35', '#12283c', '#1d3a3f', '#2d4a3c']));
  }
}
