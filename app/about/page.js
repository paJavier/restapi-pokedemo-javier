"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start p-6">
      <div className="max-w-3xl w-full bg-white rounded-2xl border-4 border-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 shadow-lg p-8 flex flex-col items-center">
        
        <h1 className="text-4xl font-bold mb-4 text-center">About This App</h1>
        
        <p className="text-gray-700 mb-4 text-center">
          Welcome to the Pokémon Viewer! This app lets you explore Pokémon with ease:
        </p>

        <ul className="list-disc list-inside mb-4 text-gray-700 space-y-2">
          <li>Browse a grid of all Pokémon.</li>
          <li>Click on a Pokémon to view detailed stats and moves in a modal.</li>
          <li>See base stats visualized on a radar chart.</li>
          <li>Navigate between Pokémon using Next / Previous buttons in the modal.</li>
        </ul>

        <p className="text-gray-700 mb-4 text-center">
          Built with <strong>React</strong> and <strong>Next.js</strong>, and uses <strong>Chart.js</strong> for stats visualization. Fully responsive and optimized for desktop and mobile.
        </p>

        <p className="text-gray-700 mb-6 text-center">
          Created as a fun project to explore Pokémon data and experiment with modern UI patterns.
        </p>

        {/* Back to Home Button */}
        <Link href="/">
          <button className="px-6 py-3 bg-gradient-to-r from-red-500 via-red-400 to-yellow-300 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform">
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}
