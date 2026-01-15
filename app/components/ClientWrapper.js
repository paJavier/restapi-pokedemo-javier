"use client";

import { useState, useEffect } from "react";
import PokemonCard from "./PokemonCard";
import Search from "./Search";
import StatsChart from "./StatsChart";

const typeColors = {
  fire: "bg-red-500",
  water: "bg-blue-500",
  grass: "bg-green-500",
  electric: "bg-yellow-400",
  bug: "bg-green-600",
  normal: "bg-gray-400",
  poison: "bg-purple-500",
  flying: "bg-sky-300",
  // add other types
};

export default function ClientWrapper({ data }) {
  const [query, setQuery] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filtered = data.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setCurrentIndex(0);
    //setSelectedPokemon(filtered[0] || null);
  }, [query]);

  const handlePrev = () => {
    const prevIndex =
      currentIndex === 0 ? filtered.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setSelectedPokemon(filtered[prevIndex]);
  };

  const handleNext = () => {
    const nextIndex =
      currentIndex === filtered.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(nextIndex);
    setSelectedPokemon(filtered[nextIndex]);
  };

  return (
    <>
      {/* Search bar */}
      <Search onSearch={setQuery} />

      {/* Pokémon grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {filtered.map((p, i) => (
          <div
            key={p.id}
            onClick={() => {
              setSelectedPokemon(p);
              setCurrentIndex(i);
            }}
            className="cursor-pointer transition transform hover:scale-105"
          >
            <PokemonCard pokemon={p} />
          </div>
        ))}
      </div>

      {/* Pokémon detail modal */}
      {selectedPokemon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPokemon(null);
          }}
        >
          <div className="relative flex flex-col md:flex-row items-center md:items-start md:space-x-6 bg-gray-50 rounded-xl border-4 border-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 shadow-lg p-4 sm:p-6 max-w-[90vw] max-h-[90vh] overflow-hidden">
            
            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 z-20"
            >
              ←
            </button>

            {/* Pokémon details */}
            <div className="flex flex-col md:flex-row md:items-center md:space-x-6 overflow-y-auto max-h-[85vh]">
              <img
                src={selectedPokemon.sprites.other["official-artwork"].front_default}
                alt={selectedPokemon.name}
                className="w-full md:w-60 h-60 object-contain rounded-lg mb-4 md:mb-0"
              />

              <div className="flex-1">
                <h2 className="text-2xl font-bold capitalize mb-2">{selectedPokemon.name}</h2>
                <p className="text-gray-500 mb-2">#{selectedPokemon.id.toString().padStart(4, "0")}</p>

                {/* Types */}
                <div className="flex gap-2 mb-4">
                  {selectedPokemon.types.map((type) => (
                    <span
                      key={type.type.name}
                      className={`text-white px-3 py-1 rounded-full text-xs font-semibold ${
                        typeColors[type.type.name] || "bg-gray-400"
                      }`}
                    >
                      {type.type.name}
                    </span>
                  ))}
                </div>

                {/* Stats chart */}
                <div className="mb-4">
                  <StatsChart stats={selectedPokemon.stats} name={selectedPokemon.name} />
                </div>

                {/* Moves list (limited height, scrollable) */}
                <div className="overflow-y-auto max-h-48 p-2 border-t border-gray-200">
                  <h3 className="font-semibold mb-2">Moves</h3>
                  <ul className="list-disc list-inside text-sm space-y-1">
                    {selectedPokemon.moves.slice(0, 10).map((moveObj) => (
                      <li key={moveObj.move.name} className="capitalize">
                        {moveObj.move.name.replace("-", " ")}
                      </li>
                    ))}
                    {selectedPokemon.moves.length > 10 && (
                      <li className="text-gray-400 italic">
                        +{selectedPokemon.moves.length - 10} more moves
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 z-20"
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
