// Eigen tekeningen van de stukken, in een vlak van 45 x 45.
const CLASSIC_BASE = '<path d="M11 39.5h23V36c0-1.6-2-2-3-3.5H14c-1 1.5-3 1.9-3 3.5z"/>';
const CLASSIC = {
  p: '<path d="M18.5 18h8c0 6 2 10.5 4.5 14.5H14C16.5 28.5 18.5 24 18.5 18z"/><circle cx="22.5" cy="13.5" r="5.8"/>',
  r: '<path d="M12 8h5v3.5h3.5V8h4v3.5H28V8h5v8l-3.5 3L31 32.5H14L15.5 19 12 16z"/><path class="line" d="M15.5 19h14"/>',
  n: '<path d="M14 32.5c0-7 7-9 7-14-2.5 2.5-5 3-7 5.5-1.5 1.5-5 .5-4.7-2.5C9.8 17 14 14.5 15.5 10.5L15 5.5 19.5 9C28.5 9 33.5 18 31.5 32.5z"/><circle class="dot" cx="18.5" cy="14" r="1.3"/>',
  b: '<path d="M22.5 10c5 4 8 8 8 12.5 0 3-1.5 5-3.5 6l1.5 4h-12l1.5-4c-2-1-3.5-3-3.5-6 0-4.5 3-8.5 8-12.5z"/><circle cx="22.5" cy="7.5" r="2.7"/><path class="line" d="M22.5 16v8M18.5 20h8"/>',
  q: '<path d="M8 13l6.5 9L16 9.5l6.5 11 6.5-11L30.5 22 37 13l-5.5 19.5h-18z"/><circle cx="8" cy="11.5" r="2.3"/><circle cx="16" cy="8" r="2.3"/><circle cx="29" cy="8" r="2.3"/><circle cx="37" cy="11.5" r="2.3"/>',
  k: '<path class="line cross" d="M22.5 3.5v10M18.5 7.5h8"/><path d="M22.5 12.5c3 0 4.2 3 3 6.5 3-4 11-3.5 11 2 0 4-4 7-5.5 11.5H14C12.5 28 8.5 25 8.5 21c0-5.5 8-6 11-2-1.2-3.5 0-6.5 3-6.5z"/>',
};

// Rechte lijnen en vlakken.
const SLEEK_BASE = '<path d="M11 34h23v5.5H11z"/>';
const SLEEK = {
  p: '<path d="M18 21h9l3 13H15z"/><circle cx="22.5" cy="15" r="6.5"/>',
  r: '<path d="M12 9h6v5h3V9h3v5h3V9h6v11h-3l1 14H14l1-14h-3z"/>',
  n: '<path d="M14 34l4-11-7 1-2-6 9-9V5l5 4 8 5 2 20z"/><circle class="dot" cx="19" cy="14" r="1.4"/>',
  b: '<path d="M22.5 5L31 19l-4 9 2 6H16l2-6-4-9z"/><path class="line" d="M25.5 12l-5 8"/>',
  q: '<path d="M8 11l7.5 9 7-13 7 13L37 11l-5 23H13z"/><path class="line" d="M14 28h17"/>',
  k: '<path class="line cross" d="M22.5 3v11M17.5 7.5h10"/><path d="M11 17l11.5-4L34 17l-4 17H15z"/><path class="line" d="M14.5 27h16"/>',
};
// Ronde poppetjes met oogjes.
const EYES = (y, x = 22.5) => `<circle class="dot" cx="${x - 3}" cy="${y}" r="1.5"/><circle class="dot" cx="${x + 3}" cy="${y}" r="1.5"/>`;
const CHEERFUL_BASE = '';
const CHEERFUL = {
  p: `<path d="M22.5 13c7 0 11 7 11 16 0 8-3 10.5-11 10.5S11.5 37 11.5 29c0-9 4-16 11-16z"/>${EYES(25)}<path class="line smile" d="M20 29.5q2.5 2.5 5 0"/>`,
  r: `<path d="M10 9q0-2 2-2h3q2 0 2 2v3h3V9q0-2 2-2h1q2 0 2 2v3h3V9q0-2 2-2h3q2 0 2 2v24q0 6.5-6 6.5H16q-6 0-6-6.5z"/>${EYES(23)}<path class="line smile" d="M20 27.5q2.5 2.5 5 0"/>`,
  n: `<path d="M17 11l1-6 6 4c8 1 11 8 11 17 0 10-3 13.5-12 13.5S12 37 13 30l1-3c-5 1-8-1-7-5 1-5 6-6 10-11z"/>${EYES(18, 21)}<path class="line smile" d="M11 22.5q2 1.5 4 0"/>`,
  b: `<circle cx="22.5" cy="6.5" r="3"/><path d="M22.5 9c8 6 11.5 13 11.5 20 0 8-3.5 10.5-11.5 10.5S11 37 11 29c0-7 3.5-14 11.5-20z"/>${EYES(25)}<path class="line smile" d="M20 29.5q2.5 2.5 5 0"/>`,
  q: `<path d="M9 8.5l6 5 7.5-8 7.5 8 6-5-1 12c1 3 1 5 1 9 0 8-4 10-13.5 10S9 37.5 9 29.5c0-4 0-6 1-9z"/>${EYES(25)}<path class="line smile" d="M19.5 29.5q3 3 6 0"/>`,
  k: `<path class="line cross" d="M22.5 3v9M18.5 6.5h8"/><path d="M22.5 11c9 0 14 5 14 14 0 10-4 14.5-14 14.5S8.5 35 8.5 25c0-9 5-14 14-14z"/>${EYES(23)}<path class="line smile" d="M19.5 28q3 3 6 0"/>`,
};
const SETS = { classic: [CLASSIC, CLASSIC_BASE], sleek: [SLEEK, SLEEK_BASE], cheerful: [CHEERFUL, CHEERFUL_BASE] };
export const SHAPES = { classic: 'Klassiek', sleek: 'Strak', cheerful: 'Vrolijk' };

let current = 'classic';
export function useShapes(name) {
  current = SETS[name] ? name : 'classic';
}

export function pieceSvg(piece, set = current) {
  const side = piece === piece.toUpperCase() ? 'white' : 'black';
  const [shapes, base] = SETS[set];
  return `<svg class="piece ${side}" viewBox="0 0 45 45" aria-hidden="true">${shapes[piece.toLowerCase()]}${base}</svg>`;
}
