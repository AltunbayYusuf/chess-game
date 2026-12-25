// Schaakklok voor twee spelers. Tijden zijn in milliseconden; `now` komt van buiten,
// zodat een test de tijd zelf kan laten lopen.
export class Clock {
  // increment: tijd die je er na elke eigen zet bij krijgt.
  constructor(minutes, remaining = null, increment = 0) {
    this.increment = increment;
    const full = minutes * 60_000;
    this.remaining = { w: remaining?.w ?? full, b: remaining?.b ?? full };
    this.running = null; // 'w', 'b' of null als de klok stilstaat
    this.since = 0;
  }

  // Zet de klok gelijk met een partij op de server. since is het moment van de laatste zet.
  sync(remaining, running, since) {
    Object.assign(this, { remaining, running, since });
  }

  // Hoe lang de tijd al op is, of 0.
  overtime(now) {
    return this.running ? Math.max(0, now - this.since - this.remaining[this.running]) : 0;
  }

  left(color, now) {
    const used = this.running === color ? now - this.since : 0;
    return Math.max(0, this.remaining[color] - used);
  }

  stop(now) {
    if (this.running) this.remaining[this.running] = this.left(this.running, now);
    this.running = null;
  }

  // De zet is gedaan: extra tijd erbij en de klok staat stil tot de volgende start.
  press(now) {
    const color = this.running;
    this.stop(now);
    if (color) this.remaining[color] += this.increment;
  }

  start(color, now) {
    this.stop(now);
    this.running = color;
    this.since = now;
  }
}

// 5:00, 0:42 en onder de twintig seconden met tienden: 0:09.4
export function formatTime(ms) {
  if (ms < 20_000) {
    const tenths = Math.ceil(ms / 100);
    return `0:${String(Math.floor(tenths / 10)).padStart(2, '0')}.${tenths % 10}`;
  }
  const seconds = Math.ceil(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
