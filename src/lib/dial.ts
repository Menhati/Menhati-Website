/**
 * The countdown dial: 60 ticks around a dark face, one lit for each day left.
 * No imports, because the browser loads this file too.
 */

/** Path of the first `n` ticks, clockwise from the top, in a 500 × 500 box. */
export function dialTicks(n: number): string {
  let d = '';
  for (let i = 0; i < Math.min(60, n); i++) {
    const a = (i * Math.PI) / 30;
    const at = (r: number) => `${Math.round(250 + r * Math.sin(a))} ${Math.round(250 - r * Math.cos(a))}`;
    d += `M${at(242)}L${at(212)}`;
  }
  return d;
}

/** The word under the number. Arabic changes it with the count: ٥ أيام, ١٩ يوماً. */
export function daysWord(n: number, lang: string): string {
  if (lang === 'en') return n === 1 ? 'day' : 'days';
  if (n === 1) return 'يوم';
  if (n === 2) return 'يومان';
  return n <= 10 ? 'أيام' : 'يوماً';
}
