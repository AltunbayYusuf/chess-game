// De puzzelpagina als rivier: elk level is een drijvende boomstam en je pion springt
// verder bij elk gehaald level. De laatste level is het eiland van de koning.
import { pieceSvg } from './pieces.js';
import { seeded } from './sky.js';

const WATER = ['#1f4c9c', '#2c62b4', '#2f6fbd', '#4a82c8', '#5f97d3', '#7fabdc', '#b9d3ea'];
const GRASS = ['#1d5232', '#27683a', '#347d42', '#468f49', '#62a653', '#86ba5c'];
const LEAVES = [['#123d2a', '#1c5535', '#2b7040', '#4c9150'], ['#1d4a24', '#33702d', '#5a9138', '#93b94c'], ['#113a35', '#1b574a', '#2d7560', '#58a080']];
const FLOWERS = ['#fffaf0', '#f6c945', '#ffe58a', '#e8a0b4'];
const HOP = 620; // duur van een sprong in milliseconden

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Alle maten hangen af van de breedte. `middle` herhaalt zich elke `period` pixels, zodat
// één geschilderd stuk landschap de hele rivier kan vullen.
export function riverShape(width, total) {
  const small = width < 700;
  const half = Math.min(width * 0.34, 290);
  const bend = Math.min(width * 0.085, 120);
  const step = small ? 80 : 98;
  const period = step * 18;
  const middle = (y) => width / 2 + bend * (0.7 * Math.sin((y / period) * 4 * Math.PI) + 0.45 * Math.sin((y / period) * 2 * Math.PI + 1));
  const random = seeded(64);
  const logs = Array.from({ length: total }, (_, level) => {
    const y = 90 + level * step + (level === total - 1 ? 90 : 0);
    const side = level === total - 1 ? 0 : (level % 2 ? 1 : -1) * (0.34 + random() * 0.16);
    return { x: Math.round(middle(y) + side * half), y, tilt: Math.round((random() - 0.5) * 14) };
  });
  return { width, half, period, middle, logs, height: logs.at(-1).y + 190 };
}

// Schildert één stuk van het landschap met losse streken; boven- en onderkant sluiten aan.
function paintLand(shape) {
  const { width: w, period: h, half, middle } = shape;
  const canvas = document.createElement('canvas');
  const scale = Math.min(devicePixelRatio || 1, 2, 1800 / w);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(canvas.width / w, canvas.height / h);
  ctx.lineCap = 'round';
  const random = seeded(1889);
  const pick = (list) => list[Math.floor(random() * list.length)];
  const near = (list, value) => list[Math.max(0, Math.min(list.length - 1, Math.floor(value * list.length + (random() - 0.5) * 2.2)))];
  const across = (x, y) => (x - middle(y)) / half;
  const flow = (y) => Math.atan2(2, middle(y + 1) - middle(y - 1));
  const wrapped = (y, margin, draw) => {
    draw(y);
    if (y < margin) draw(y + h);
    if (y > h - margin) draw(y - h);
  };
  const stroke = (x, y, angle, length, width, color) => wrapped(y, length + width, (top) => {
    const dx = (Math.cos(angle) * length) / 2;
    const dy = (Math.sin(angle) * length) / 2;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x - dx, top - dy);
    ctx.quadraticCurveTo(x + dy * 0.15, top - dx * 0.15, x + dx, top + dy);
    ctx.stroke();
  });
  const dot = (x, y, rx, ry, color) => wrapped(y, ry + 2, (top) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, top, rx, ry, 0, 0, 7);
    ctx.fill();
  });

  ctx.fillStyle = GRASS[2];
  ctx.fillRect(0, 0, w, h);
  // Zachte vlekken licht en donker gras; hele golven over de hoogte, zodat het blijft aansluiten.
  const meadow = (x, y) => 0.5 + 0.24 * Math.sin(x / 90 + 3 * Math.sin((y / h) * 6 * Math.PI)) + 0.2 * Math.sin((y / h) * 10 * Math.PI + x / 160);
  const count = Math.min(26000, (w * h) / 60);
  for (let i = 0; i < count; i++) {
    const x = random() * w;
    const y = random() * h;
    if (Math.abs(across(x, y)) > 0.98) stroke(x, y, -Math.PI / 2 + (random() - 0.5) * 1.3, 9 + random() * 10, 2.5 + random() * 2.5, near(GRASS, meadow(x, y)));
  }

  // De bedding, de oever van zand en daarna het water zelf.
  const bank = (extra, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let y = -10; y <= h + 10; y += 6) ctx.lineTo(middle(y) - half - extra, y);
    for (let y = h + 10; y >= -10; y -= 6) ctx.lineTo(middle(y) + half + extra, y);
    ctx.fill();
  };
  bank(9, '#b99a5b');
  for (let y = 0; y < h; y += 5) {
    for (const side of [-1, 1]) stroke(middle(y) + side * (half + 5 + random() * 8), y, flow(y) + (random() - 0.5) * 0.5, 12, 4, pick(['#d8bd7c', '#c9aa68', '#e6d09a', '#a98a50']));
  }
  bank(0, WATER[1]);
  for (let i = 0; i < count * 0.5; i++) {
    const y = random() * h;
    const place = (random() * 2 - 1) * 0.96;
    const light = 0.12 + 0.5 * place * place + 0.16 * Math.sin(place * 9 + 2 * Math.sin((y / h) * 8 * Math.PI));
    stroke(middle(y) + place * half, y, flow(y) + (random() - 0.5) * 0.25, 16 + random() * 26, 2 + random() * 3, near(WATER, light));
  }
  for (let y = 0; y < h; y += 7) {
    for (const side of [-1, 1]) stroke(middle(y) + side * (half - 3 - random() * 5), y, flow(y), 12, 2, pick(['#e8f3fb', '#b9d3ea', '#cfe3f3']));
  }

  // Riet, waterlelies en stenen langs de kant.
  for (let y = 20; y < h; y += 46 + random() * 60) {
    const side = random() < 0.5 ? -1 : 1;
    const x = middle(y) + side * half;
    const kind = random();
    if (kind < 0.4) {
      for (let i = 0; i < 9; i++) stroke(x + (random() - 0.5) * 24, y - random() * 6, -Math.PI / 2 + (random() - 0.5) * 0.5, 22 + random() * 14, 2.4, pick(['#2f6b35', '#5c9440', '#a9b554']));
      for (let i = 0; i < 3; i++) stroke(x + (random() - 0.5) * 18, y - 18 - random() * 6, -Math.PI / 2, 8, 5, '#7a4b25');
    } else if (kind < 0.75) {
      for (let i = 0; i < 3; i++) {
        const lx = x - side * (14 + random() * 22);
        const ly = y + (random() - 0.5) * 34;
        dot(lx, ly + 2, 10, 6, '#173f7c');
        dot(lx, ly, 10, 6, pick(['#3f8a4a', '#58a052', '#2f7443']));
        if (i === 0) { dot(lx, ly - 3, 5, 4, '#fffaf0'); dot(lx, ly - 3, 2, 2, '#f6c945'); }
      }
    } else {
      dot(x, y + 3, 15, 9, '#39486a');
      dot(x - 1, y, 13, 8, '#8c98ae');
      dot(x - 4, y - 3, 6, 3, '#c3ccd9');
    }
  }

  // Bloemen en bomen op het gras. Bomen van achter naar voor, zodat ze elkaar netjes overlappen.
  for (let i = 0; i < (w * h) / 2600; i++) {
    const x = random() * w;
    const y = random() * h;
    if (Math.abs(across(x, y)) * half < half + 16) continue;
    const color = pick(FLOWERS);
    for (let n = 0; n < 4; n++) dot(x + (random() - 0.5) * 20, y + (random() - 0.5) * 14, 2.2, 2.2, color);
  }
  const trees = [];
  for (let i = 0; i < (w * h) / 700; i++) {
    const size = 20 + random() * (w < 700 ? 10 : 24);
    const tree = { x: random() * w, y: random() * h, size, leaves: pick(LEAVES) };
    if (Math.abs(across(tree.x, tree.y)) * half < half + size * 0.9 + 6) continue;
    const gap = (other) => Math.min(Math.abs(other.y - tree.y), h - Math.abs(other.y - tree.y));
    if (trees.every((other) => Math.hypot(other.x - tree.x, gap(other)) > (other.size + size) * 0.95)) trees.push(tree);
  }
  for (const { x, y, size, leaves } of trees.sort((a, b) => a.y - b.y)) {
    dot(x + size * 0.25, y + size * 0.75, size * 0.85, size * 0.36, '#0f352499');
    stroke(x, y + size * 0.55, Math.PI / 2, size * 0.7, size * 0.2, '#5b3a20');
    for (let i = 0; i < size * 4; i++) {
      const layer = Math.min(3, Math.floor((i / (size * 4)) * 4));
      const angle = random() * 7;
      const reach = Math.sqrt(random()) * size * (0.9 - layer * 0.14);
      stroke(x - layer * size * 0.09 + Math.cos(angle) * reach, y - size * 0.25 - layer * size * 0.1 + Math.sin(angle) * reach * 0.9, angle + 1.6, size * 0.26, size * 0.17, leaves[layer]);
    }
  }
  return canvas;
}

const logSvg = `<svg viewBox="0 0 132 54" aria-hidden="true">
  <path class="wake" d="M8 40q58 18 118-2"/>
  <path class="stub" d="M92 13l9-11 8 3-5 12z"/>
  <rect class="bark" x="5" y="9" width="121" height="36" rx="17"/>
  <path class="shine" d="M24 15h84"/>
  <path class="grain" d="M34 22h20M62 19h34M36 39h26M74 40h36M100 25h14"/>
  <ellipse class="end" cx="17" cy="27" rx="12" ry="18"/>
  <path class="ring" d="M17 15a8 12 0 1 0 .1 0M17 21a4 6 0 1 0 .1 0"/>
</svg>`;

const islandSvg = `<svg viewBox="0 0 240 130" aria-hidden="true">
  <ellipse cx="120" cy="88" rx="118" ry="40" fill="#b9d3ea" opacity=".55"/>
  <ellipse cx="120" cy="82" rx="108" ry="36" fill="#d8bd7c"/>
  <ellipse cx="120" cy="74" rx="94" ry="29" fill="#347d42"/>
  <ellipse cx="112" cy="68" rx="76" ry="20" fill="#62a653"/>
</svg>`;

// `root` is het vak van de rivier. `onLand` klinkt bij elke landing van de pion.
export function createRiver(root, { total, onLand }) {
  const map = root.querySelector('#levels-map');
  const water = root.querySelector('canvas');
  const pawn = root.querySelector('#traveller');
  let shape = null;
  let painted = null;
  let reached = 0;
  let at = null; // de stam waar de pion nu staat
  let hopping = false;
  let flowing = false;

  const goal = () => Math.min(reached, total - 1);
  const spot = (level) => ({ x: shape.logs[level].x, y: shape.logs[level].y - (level === total - 1 ? -14 : 8) });
  const place = (level) => {
    const { x, y } = spot(level);
    pawn.style.transform = `translate(${x}px, ${y}px)`;
  };
  // Midden onder de balk die bovenaan blijft staan.
  const scrollToLevel = (level, behavior) => {
    const top = root.getBoundingClientRect().top + scrollY + shape.logs[level].y;
    scrollTo({ top: top - innerHeight * 0.52, behavior });
  };

  function layout() {
    const width = root.clientWidth;
    if (!width || shape?.width === width) return;
    shape = riverShape(width, total);
    root.style.height = `${shape.height}px`;
    const mine = shape;
    // Schilderen kost even: laat eerst de pagina zien.
    setTimeout(() => {
      if (shape !== mine) return;
      paintLand(mine).toBlob((blob) => {
        if (shape !== mine || !blob) return;
        if (painted) URL.revokeObjectURL(painted);
        painted = URL.createObjectURL(blob);
        root.style.backgroundImage = `url(${painted})`;
        root.style.backgroundSize = `${mine.width}px ${mine.period}px`;
      }, 'image/jpeg', 0.88);
    }, 30);
  }

  function draw() {
    map.innerHTML = shape.logs.map(({ x, y, tilt }, level) => {
      const state = level < reached ? 'solved' : level === reached ? 'current' : 'locked';
      const label = { solved: 'gehaald', current: 'open', locked: 'nog op slot' }[state];
      const last = level === total - 1;
      return `<button type="button" class="${state}${last ? ' island' : ''}" data-level="${level}" aria-label="Level ${level}, ${label}"`
        + ` style="left:${x}px;top:${y}px;--tilt:${tilt}deg;--wait:${-(level * 0.7) % 5}s"${state === 'locked' ? ' disabled' : ''}>`
        + `<span class="float">${last ? `${islandSvg}${pieceSvg('R')}${pieceSvg('K')}${pieceSvg('R')}` : logSvg}<b>${level}</b></span></button>`;
    }).join('');
  }

  // Lichte streepjes die met de stroom meedrijven, alleen in het deel dat je ziet.
  function flow() {
    if (flowing || calm()) return;
    flowing = true;
    const random = seeded(7);
    const glints = Array.from({ length: 70 }, () => ({ side: (random() * 2 - 1) * 0.93, y: random(), speed: 24 + random() * 34, length: 12 + random() * 26 }));
    const ctx = water.getContext('2d');
    const frame = (now) => {
      if (!root.offsetParent) { flowing = false; return; }
      requestAnimationFrame(frame);
      const w = shape.width;
      const h = water.clientHeight;
      if (water.width !== w || water.height !== h) { water.width = w; water.height = h; }
      const top = water.getBoundingClientRect().top - root.getBoundingClientRect().top;
      const span = h + 120;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#eaf5ff';
      for (const { side, y, speed, length } of glints) {
        const travelled = y * span + (now / 1000) * speed;
        const screen = ((((travelled - top) % span) + span) % span) - 60;
        const world = top + screen;
        ctx.globalAlpha = 0.18 + 0.3 * Math.abs(Math.sin(now / 1400 + y * 20));
        ctx.beginPath();
        for (let i = 0; i <= 3; i++) ctx.lineTo(shape.middle(world + (i * length) / 3) + side * shape.half, screen + (i * length) / 3);
        ctx.stroke();
      }
    };
    requestAnimationFrame(frame);
  }

  async function hop(from, to) {
    const a = spot(from);
    const b = spot(to);
    const height = 70;
    const steps = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      const stretch = i === 0 || i === 12 ? 'scale(1.12, .86)' : 'scale(.96, 1.06)';
      return { transform: `translate(${a.x + (b.x - a.x) * t}px, ${a.y + (b.y - a.y) * t - height * 4 * t * (1 - t)}px) ${stretch}` };
    });
    scrollToLevel(to, 'smooth');
    await pawn.animate(steps, { duration: HOP, easing: 'cubic-bezier(.4, 0, .6, 1)' }).finished.catch(() => {});
    at = to;
    place(to);
    const log = map.children[to].querySelector('.float');
    log.animate([{ translate: '0 0' }, { translate: '0 9px' }, { translate: '0 -3px' }, { translate: '0 0' }], { duration: 520, easing: 'ease-out' });
    onLand();
  }

  function render(count) {
    reached = count;
    at ??= goal();
    layout();
    if (!shape || !root.offsetParent) return;
    draw();
    pawn.innerHTML = pieceSvg('P');
    if (!hopping) place(Math.min(at, goal()));
    flow();
  }

  // De speler komt op de pagina: laat de pion springen als er sinds de vorige keer levels bij zijn.
  async function visit() {
    if (hopping) return;
    at = Math.min(at, goal());
    if (calm()) at = goal();
    else at = Math.max(at, goal() - 3);
    place(at);
    scrollToLevel(at, 'instant');
    if (at === goal()) return;
    hopping = true;
    await new Promise((done) => setTimeout(done, 350));
    while (at < goal() && root.offsetParent) await hop(at, at + 1);
    hopping = false;
  }

  addEventListener('resize', () => {
    if (!root.offsetParent || shape?.width === root.clientWidth) return;
    render(reached);
  });

  return { render, visit, toPawn: () => scrollToLevel(goal(), calm() ? 'instant' : 'smooth'), waiting: (count) => at !== null && !calm() && at < Math.min(count, total - 1) };
}
