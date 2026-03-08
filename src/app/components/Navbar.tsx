'use client';

import Link from "next/link";
import CartSummary from "./CartSummary";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
      <div className="font-bold text-lg">Nourzadid Maulana</div>
      <div className="flex items-center space-x-4">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/posts" className="hover:underline">Posts</Link>
        <Link href="/contact" className="hover:underline">Contact</Link>
        <Link href="/shop" className="hover:underline">Shop</Link>
        <Link href="/login" className="hover:underline">Login</Link>
        <CartSummary />
      </div>
    </nav>
  );
}