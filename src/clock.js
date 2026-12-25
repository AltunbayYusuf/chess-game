// Schaakklok voor twee spelers. Tijden zijn in milliseconden; `now` komt van buiten,
// zodat een test de tijd zelf kan laten lopen.
export class Clock {
  constructor(minutes, remaining = null) {
    const full = minutes * 60_000;
    this.remaining = { w: remaining?.w ?? full, b: remaining?.b ?? full };
    this.running = null; // 'w', 'b' of null als de klok stilstaat
    this.since = 0;
  }

  left(color, now) {
    const used = this.running === color ? now - this.since : 0;
    return Math.max(0, this.remaining[color] - used);
  }

  stop(now) {
    if (this.running) this.remaining[this.running] = this.left(this.running, now);
    this.running = null;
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
