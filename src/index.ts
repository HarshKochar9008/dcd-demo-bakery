import { cartTotal } from "./cart.ts";
import { formatPrice } from "./money.ts";

const items = [
  { name: "Sourdough", pence: 450, qty: 2 },
  { name: "Croissant", pence: 210, qty: 1 },
];
console.log(`Total: ${formatPrice(cartTotal(items))}`);
