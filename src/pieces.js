// Eigen tekeningen van de stukken, in een vlak van 45 x 45.
const BASE = '<path d="M11 39.5h23V36c0-1.6-2-2-3-3.5H14c-1 1.5-3 1.9-3 3.5z"/>';
const SHAPES = {
  p: '<path d="M18.5 18h8c0 6 2 10.5 4.5 14.5H14C16.5 28.5 18.5 24 18.5 18z"/><circle cx="22.5" cy="13.5" r="5.8"/>',
  r: '<path d="M12 8h5v3.5h3.5V8h4v3.5H28V8h5v8l-3.5 3L31 32.5H14L15.5 19 12 16z"/><path class="line" d="M15.5 19h14"/>',
  n: '<path d="M14 32.5c0-7 7-9 7-14-2.5 2.5-5 3-7 5.5-1.5 1.5-5 .5-4.7-2.5C9.8 17 14 14.5 15.5 10.5L15 5.5 19.5 9C28.5 9 33.5 18 31.5 32.5z"/><circle class="dot" cx="18.5" cy="14" r="1.3"/>',
  b: '<path d="M22.5 10c5 4 8 8 8 12.5 0 3-1.5 5-3.5 6l1.5 4h-12l1.5-4c-2-1-3.5-3-3.5-6 0-4.5 3-8.5 8-12.5z"/><circle cx="22.5" cy="7.5" r="2.7"/><path class="line" d="M22.5 16v8M18.5 20h8"/>',
  q: '<path d="M8 13l6.5 9L16 9.5l6.5 11 6.5-11L30.5 22 37 13l-5.5 19.5h-18z"/><circle cx="8" cy="11.5" r="2.3"/><circle cx="16" cy="8" r="2.3"/><circle cx="29" cy="8" r="2.3"/><circle cx="37" cy="11.5" r="2.3"/>',
  k: '<path class="line cross" d="M22.5 3.5v10M18.5 7.5h8"/><path d="M22.5 12.5c3 0 4.2 3 3 6.5 3-4 11-3.5 11 2 0 4-4 7-5.5 11.5H14C12.5 28 8.5 25 8.5 21c0-5.5 8-6 11-2-1.2-3.5 0-6.5 3-6.5z"/>',
};

export function pieceSvg(piece) {
  const side = piece === piece.toUpperCase() ? 'white' : 'black';
  return `<svg class="piece ${side}" viewBox="0 0 45 45" aria-hidden="true">${SHAPES[piece.toLowerCase()]}${BASE}</svg>`;
}
