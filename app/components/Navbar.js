"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="p-4 bg-gradient-to-r from-red-500 via-red-400 to-yellow-300 text-white flex justify-between items-center shadow-lg">
      {/* Title */}
      <h1 className="text-xl font-bold flex items-center gap-2">
        {/* Optional Pokéball Icon */}
        {/* <PokeballIcon className="w-6 h-6" /> */}
        Pokédex
      </h1>

      {/* Links */}
      <div className="space-x-4">
        <Link
          href="/"
          className="px-3 py-1 rounded-full bg-white/20 hover:bg-white/40 transition-colors"
        >
          Home
        </Link>

        <Link
          href="/about"
          className="px-3 py-1 rounded-full bg-white/20 hover:bg-white/40 transition-colors"
        >
          About
        </Link>
      </div>
    </nav>
  );
}
