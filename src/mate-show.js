// Het moment na schaakmat: de verliezende koning valt om, de winnende koning juicht en er
// dwarrelen kleine schaakstukken naar beneden.
import { pieceSvg } from './pieces.js';

const LENGTH = 5000;
const TINTS = ['ivory', 'gold', 'blue'];

let started = null; // wanneer het feestje begon, of null
let confetti = null;
let timer = null;

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Naar welke kant de koning valt: altijd naar het midden, zodat hij op het bord blijft.
export const fallSide = (place) => ((place & 7) < 4 ? 1 : -1);

export function startMateShow() {
  stopMateShow();
  if (calm()) return;
  started = performance.now();
  dropConfetti();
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

function dropConfetti() {
  confetti = document.createElement('div');
  confetti.className = 'confetti';
  confetti.setAttribute('aria-hidden', 'true');
  // Op een telefoon minder stukjes, zodat het bord zichtbaar blijft.
  const count = innerWidth < 700 ? 26 : 46;
  const between = (low, high) => low + Math.random() * (high - low);
  for (let i = 0; i < count; i++) {
    const item = document.createElement('i');
    item.className = TINTS[i % TINTS.length];
    item.innerHTML = pieceSvg('PNBRQK'[Math.floor(Math.random() * 6)]);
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
  document.body.append(confetti);
}
