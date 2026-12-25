// Schildert een rustige nachtlucht met losse penseelstreken, met een knipoog naar Van Gogh.
// style.css legt er een donkere laag overheen, zodat het schaken de aandacht houdt.
const BLUES = ['#0f2a66', '#17397f', '#1f4c9c', '#2c62b4', '#4a82c8', '#7fabdc', '#b9d3ea'];
const GOLDS = ['#fff6d2', '#ffe58a', '#f6c945', '#dba632'];
const STARS = [[0.1, 0.14, 0.028], [0.88, 0.12, 0.045], [0.94, 0.62, 0.024]];
const SWIRLS = [[0.42, 0.34, 0.3, 1], [0.68, 0.46, 0.2, -1]];

// Vaste reeks toevalsgetallen: het schilderij is elke keer hetzelfde.
export function seeded(seed) {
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
    const y = random() * h;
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
}
