export interface Item {
  name: string;
  pence: number;
  qty: number;
}

export function cartTotal(items: Item[]): number {
  return items.reduce((sum, { pence, qty }) => sum + pence * qty, 0);
}

export function applyLoyaltyStamp(total: number, code: string): number {
  return code === "BREAD10" ? Math.round(total * 0.9) : total;
}
