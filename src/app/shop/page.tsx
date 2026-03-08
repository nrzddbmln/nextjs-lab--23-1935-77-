'use client';

import { useCart } from "@/lib/cart-context";

const products = [
  { id: 1, name: "A", price: 10 },
  { id: 2, name: "B", price: 15 },
  { id: 3, name: "C", price: 20 },
];

export default function ShopPage() {
  const { addItem } = useCart();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Shop</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="p-4 border rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600 mb-4">${product.price.toFixed(2)}</p>
            <button
              onClick={() => addItem(product)}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}