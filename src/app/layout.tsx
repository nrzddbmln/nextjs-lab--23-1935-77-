import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import CartProviderWrapper from "./components/CartProviderWrapper";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nourzadid Maulana",
  description:
    "A learning project using Next.js components and layout structure",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentYear = new Date().getFullYear();

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <CartProviderWrapper>
          <Navbar />

          <main className="min-h-screen p-8">{children}</main>

          <footer className="bg-gray-900 text-center text-white p-4">
            © {currentYear} Nourzadid Maulana. All rights reserved.
          </footer>
        </CartProviderWrapper>
      </body>
    </html>
  );
}