// Warme, houten geluiden, volledig in code gemaakt met Web Audio (geen geluidsbestanden).

// Boventonen van een houten blokje: [verhouding, sterkte, uitklinktijd in seconden].
const WOOD = [[1, 1, 0.16], [2.76, 0.35, 0.07], [5.4, 0.12, 0.03]];
const CHORD = [261.63, 329.63, 392, 523.25]; // C, E, G, C

function tone(ctx, out, { freq, at, volume, decay }) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + decay);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + decay);
}

function noise(ctx, seconds, shape) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * shape(i / data.length);
  return buffer;
}

// Eén tik van hout op hout. De toonhoogte wisselt licht, zodat het niet eentonig wordt.
function knock(ctx, out, at, freq, volume) {
  const base = freq * (0.96 + Math.random() * 0.08);
  for (const [ratio, strength, decay] of WOOD) {
    tone(ctx, out, { freq: base * ratio, at, volume: volume * strength, decay });
  }
  const felt = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  felt.buffer = noise(ctx, 0.03, (t) => (1 - t) ** 3);
  filter.type = 'lowpass';
  filter.frequency.value = 1400;
  gain.gain.value = volume * 0.6;
  felt.connect(filter).connect(gain).connect(out);
  felt.start(at);
}

const SOUNDS = {
  move: (ctx, out, at) => knock(ctx, out, at, 230, 0.4),
  capture: (ctx, out, at) => { knock(ctx, out, at, 300, 0.3); knock(ctx, out, at + 0.07, 185, 0.45); },
  castle: (ctx, out, at) => { knock(ctx, out, at, 230, 0.35); knock(ctx, out, at + 0.13, 260, 0.35); },
  check: (ctx, out, at) => {
    knock(ctx, out, at, 230, 0.4);
    tone(ctx, out, { freq: 523.25, at: at + 0.06, volume: 0.12, decay: 0.5 });
    tone(ctx, out, { freq: 659.25, at: at + 0.15, volume: 0.1, decay: 0.6 });
  },
  end: (ctx, out, at) => {
    knock(ctx, out, at, 200, 0.4);
    CHORD.forEach((freq, i) => tone(ctx, out, { freq, at: at + 0.12 + i * 0.09, volume: 0.12, decay: 1.4 }));
  },
};

export function soundFor(move, status) {
  if (status.over) return 'end';
  if (status.check) return 'check';
  if (move.captured) return 'capture';
  return move.castle ? 'castle' : 'move';
}

// Los van playSound, zodat een test het geluid ook zonder luidspreker kan berekenen.
export function schedule(ctx, kind, at) {
  const out = ctx.createGain();
  const room = ctx.createConvolver(); // een klein beetje kamergalm
  const wet = ctx.createGain();
  room.buffer = noise(ctx, 0.3, (t) => (1 - t) ** 4);
  wet.gain.value = 0.2;
  out.connect(ctx.destination);
  out.connect(room).connect(wet).connect(ctx.destination);
  SOUNDS[kind](ctx, out, at);
}

let context = null;

// Alleen aanroepen na een klik of toets: browsers blokkeren geluid dat vanzelf start.
export async function playSound(kind) {
  try {
    context ??= new AudioContext();
    if (context.state !== 'running') await context.resume();
    schedule(context, kind, context.currentTime + 0.005);
  } catch { /* geen geluid beschikbaar: het spel gaat gewoon door */ }
}
