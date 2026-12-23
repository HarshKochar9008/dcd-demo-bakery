export interface Item {
  name: string;
  pence: number;
  qty: number;
}

export function cartTotal(items: Item[]): number {
  return items.reduce((sum, { pence, qty }) => sum + pence * qty, 0);
}
