import { test } from "node:test";
import assert from "node:assert/strict";
import { cartTotal } from "../src/cart.ts";
import { formatPrice } from "../src/money.ts";

test("adds up a cart", () => {
  assert.equal(cartTotal([{ name: "Tea", pence: 250, qty: 2 }]), 500);
});

test("formats pence as pounds", () => {
  assert.equal(formatPrice(680), "£6.80");
});
