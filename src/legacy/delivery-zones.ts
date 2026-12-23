// Flat rates from the 2023 van round.
const RATES: Record<string, number> = { town: 250, village: 450, county: 795 };

export function quoteDeliveryPence(band: string): number {
  const rate = RATES[band];
  if (rate === undefined) throw new Error(`Unknown band ${band}`);
  return rate;
}
