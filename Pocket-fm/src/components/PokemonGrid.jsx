import React from "react";
import PokemonCard from "./PokemonCard.jsx";
import "./PokemonGrid.css";

export default function PokemonGrid({
  pokemon,
  favorites,
  onFavorite,
  onSelect,
  typeLoading
}) {
  if (typeLoading) {
    return (
      <div className="grid-state">
        <div className="spinner" aria-label="Loading type data" />
        <p>Loading type data...</p>
      </div>
    );
  }

  if (pokemon.length === 0) {
    return (
      <div className="grid-state empty">
        <div className="empty-icon">¿</div>
        <h3>No Pokémon found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="pokemon-grid">
      {pokemon.map((p, i) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          isFavorite={favorites.includes(p.id)}
          onFavorite={onFavorite}
          onClick={onSelect}
          style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
        />
      ))}
    </div>
  );
}
