export default function PokemonCard({ pokemon }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
      {/* Image */}
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        className="w-full h-40 object-contain mb-2"
      />

      {/* ID */}
      <p className="text-gray-500 text-sm mb-1">#{pokemon.id.toString().padStart(4, "0")}</p>

      {/* Name */}
      <h2 className="text-lg font-semibold capitalize mb-2">{pokemon.name}</h2>

      {/* Types */}
      <div className="flex gap-2">
        {pokemon.types.map((type) => (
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
    </div>
  );
}

// Define colors for each Pokémon type
const typeColors = {
  grass: "bg-green-500",
  poison: "bg-purple-500",
  fire: "bg-orange-500",
  flying: "bg-sky-400",
  water: "bg-blue-500",
  electric: "bg-yellow-400",
  ice: "bg-cyan-300",
  ground: "bg-yellow-600",
  rock: "bg-gray-500",
  fighting: "bg-red-700",
  psychic: "bg-pink-500",
  ghost: "bg-indigo-700",
  dark: "bg-gray-800",
  dragon: "bg-indigo-400",
  steel: "bg-gray-400",
  fairy: "bg-pink-300",
  normal: "bg-gray-300",
  bug: "bg-green-400",
};
