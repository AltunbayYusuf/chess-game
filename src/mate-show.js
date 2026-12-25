// Het moment na schaakmat: de verliezende koning valt om, de winnende koning juicht en er
// dwarrelen kleine schaakstukken naar beneden.
import { pieceSvg } from './pieces.js';

const LENGTH = 5000;
// De winst-animaties, met hoeveel medailles je ervoor nodig hebt.
export const SHOWS = {
  pieces: { name: 'Schaakstukjes', medals: 0 },
  stars: { name: 'Sterrennacht', medals: 3 },
  crowns: { name: 'Gouden kronen', medals: 6 },
  fireworks: { name: 'Vuurwerk', medals: 10 },
};
const TINTS = ['ivory', 'gold', 'blue'];

let started = null; // wanneer het feestje begon, of null
let confetti = null;
let timer = null;

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Naar welke kant de koning valt: altijd naar het midden, zodat hij op het bord blijft.
export const fallSide = (place) => ((place & 7) < 4 ? 1 : -1);

export function startMateShow(kind = 'pieces') {
  stopMateShow();
  if (calm()) return;
  started = performance.now();
  dropConfetti(kind);
  timer = setTimeout(stopMateShow, LENGTH + 200);
}

export function stopMateShow() {
  clearTimeout(timer);
  started = null;
  confetti?.remove();
  confetti = null;
}

// Zet de koningen in beweging. Het bord wordt soms opnieuw getekend tijdens het feestje;
// dan gaat de beweging verder waar hij was.
export function animateKings(loser, winner, side) {
  if (started === null || !loser || !winner) return;
  const run = (element, frames, options) => {
    element.animate(frames, options).currentTime = performance.now() - started;
  };
  const lying = (degrees) => `translate(${side * -10}%, ${Math.round(degrees / 6)}%) rotate(${side * degrees}deg)`;
  run(loser, [
    { transform: lying(0), easing: 'ease-in-out' },
    { transform: lying(-7), offset: 0.22, easing: 'ease-in' },
    { transform: lying(84), offset: 0.62, easing: 'ease-out' },
    { transform: lying(68), offset: 0.78, easing: 'ease-in' },
    { transform: lying(78) },
  ], { duration: 1300, delay: 250, fill: 'backwards' });
  run(winner, [
    { transform: 'none', easing: 'ease-out' },
    { transform: 'translateY(-26%) scale(1.14) rotate(-9deg)', offset: 0.25, easing: 'ease-in' },
    { transform: 'scale(1.06, .94)', offset: 0.5, easing: 'ease-out' },
    { transform: 'translateY(-26%) scale(1.14) rotate(9deg)', offset: 0.75, easing: 'ease-in' },
    { transform: 'none' },
  ], { duration: 1000, delay: 1000, iterations: 4 });
}

function dropConfetti(kind) {
  confetti = document.createElement('div');
  confetti.className = 'confetti';
  confetti.setAttribute('aria-hidden', 'true');
  document.body.append(confetti);
  if (kind === 'stars') return riseStars();
  if (kind === 'fireworks') return lightFireworks();
  // Op een telefoon minder stukjes, zodat het bord zichtbaar blijft.
  const count = innerWidth < 700 ? 26 : 46;
  for (let i = 0; i < count; i++) {
    const item = document.createElement('i');
    item.className = kind === 'crowns' ? 'gold' : TINTS[i % TINTS.length];
    item.innerHTML = pieceSvg(kind === 'crowns' ? 'QK'[i % 2] : 'PNBRQK'[Math.floor(Math.random() * 6)]);
    // Netjes verdeeld over de breedte, met wat loting per stukje.
    item.style.left = `${((i * 37) % count + Math.random()) / count * 100}%`;
    item.style.width = item.style.height = `${between(20, 38)}px`;
    confetti.append(item);
    const fall = between(3000, 3900);
    const sway = between(14, 42) * (Math.random() < 0.5 ? -1 : 1);
    const turn = between(-50, 50);
    item.animate([0, 0.25, 0.5, 0.75, 1].map((at, step) => ({
      transform: `translate(${step % 2 ? sway : -sway}px, calc(${at} * (100vh + 90px))) rotate(${turn * (step - 2) / 2}deg)`,
      opacity: at === 1 ? 0 : 1,
      easing: 'ease-in-out',
    })), { duration: fall, delay: between(0, LENGTH - fall), fill: 'both' });
  }
  return undefined;
}

const between = (low, high) => low + Math.random() * (high - low);
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>';

function addSpark(html, size, x, y) {
  const item = document.createElement('i');
  item.className = 'spark';
  item.innerHTML = html;
  Object.assign(item.style, { left: `${x}%`, top: `${y}%`, width: `${size}px`, height: `${size}px` });
  confetti.append(item);
  return item;
}

// Sterren die rustig opkomen, twinkelen en een beetje draaien.
function riseStars() {
  for (let i = 0; i < (innerWidth < 700 ? 24 : 44); i++) {
    const item = addSpark(STAR, between(14, 40), between(2, 96), between(4, 94));
    item.animate([
      { transform: 'scale(0) rotate(0deg)', opacity: 0 },
      { transform: 'scale(1) rotate(60deg)', opacity: 1, offset: 0.4 },
      { transform: 'scale(.7) rotate(90deg)', opacity: 0.8, offset: 0.6 },
      { transform: 'scale(1.1) rotate(120deg)', opacity: 1, offset: 0.75 },
      { transform: 'scale(0) rotate(180deg)', opacity: 0 },
    ], { duration: between(1800, 2600), delay: between(0, 2400), fill: 'both', easing: 'ease-in-out' });
  }
}

// Zes zachte vuurpijlen, zonder felle flitsen.
function lightFireworks() {
  const colors = ['#f6c945', '#7fb0ea', '#fffdf6'];
  for (let shot = 0; shot < 6; shot++) {
    const [x, y, delay] = [between(12, 88), between(14, 50), shot * 620];
    for (let i = 0; i < 18; i++) {
      const item = addSpark('', 7, x, y);
      item.style.background = colors[shot % 3];
      const angle = (i / 18) * Math.PI * 2;
      const reach = between(70, 130);
      item.animate([
        { transform: 'scale(.4)', opacity: 0, easing: 'ease-out' },
        { transform: 'scale(1)', opacity: 1, offset: 0.08, easing: 'ease-out' },
        { transform: `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach}px)`, opacity: 1, offset: 0.55, easing: 'ease-in' },
        { transform: `translate(${Math.cos(angle) * reach * 1.1}px, ${Math.sin(angle) * reach * 1.1 + 60}px) scale(.3)`, opacity: 0 },
      ], { duration: 1700, delay, fill: 'both' });
    }
  }
}
