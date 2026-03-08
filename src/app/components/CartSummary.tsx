'use client';

import { useCart } from "@/lib/cart-context";

export default function CartSummary() {
  const { items, total } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-gray-800 text-white px-3 py-1 rounded">
      🛒 {itemCount} item{itemCount !== 1 ? "s" : ""} (${total.toFixed(2)})
    </div>
  );
}