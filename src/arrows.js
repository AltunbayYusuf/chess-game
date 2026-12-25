// Tekent pijlen en cirkels over het bord. Een teken is { from, to, color } met plaatsen op het
// scherm (0 tot 63, linksboven eerst); zijn from en to gelijk, dan wordt het een cirkel.
export const YOURS = '#e07b1f';
export const ADVICE = '#1f9d6b';

const center = (place) => [(place & 7) + 0.5, (place >> 3) + 0.5];

export function arrowsSvg(marks) {
  return marks.map(({ from, to, color }) => {
    const [x1, y1] = center(from);
    if (from === to) return `<circle cx="${x1}" cy="${y1}" r=".44" fill="none" stroke="${color}" stroke-width=".09"/>`;
    const [x2, y2] = center(to);
    const length = Math.hypot(x2 - x1, y2 - y1);
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    // Getekend als een pijl naar rechts, daarna gedraaid.
    return `<path transform="translate(${x1} ${y1}) rotate(${angle})" fill="${color}"
      d="M.25-.09H${length - 0.4}V-.27L${length - 0.02} 0L${length - 0.4} .27V.09H.25Z"/>`;
  }).join('');
}
