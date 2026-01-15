"use client";
import { useState, useEffect } from "react";

export default function Search({ onSearch }) {
  const [value, setValue] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // mark that we're running on client
  }, []);

  // Only render input after client hydration
  if (!isClient) return null;

  return (
    <input
      type="text"
      placeholder="Search Pokémon..."
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onSearch(e.target.value.toLowerCase());
      }}
      className="border p-2 rounded w-full mb-4"
    />
  );
}
