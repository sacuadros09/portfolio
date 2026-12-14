/**
 * Column spans, out of 12, that keep a two-per-row grid uneven and alternating:
 * 7+5, then 5+7. A card left alone takes the whole row.
 */
export function bentoSpans(count: number): (12 | 7 | 5)[] {
  const pattern = [7, 5, 5, 7] as const;
  return Array.from({ length: count }, (_, i) => (i === count - 1 && count % 2 ? 12 : pattern[i % 4]!));
}
