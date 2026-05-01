import React, { useState } from "react";
import {
  getTypeColor,
  getTypeBg,
  formatName,
  padId
} from "../utils/typeColors";
import "./PokemonCard.css";

export default function PokemonCard({
  pokemon,
  isFavorite,
  onFavorite,
  onClick,
  style
}) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const handleFav = (e) => {
    e.stopPropagation();
    onFavorite(pokemon.id);
  };

  return (
    <article
      className="pokemon-card"
      onClick={() => onClick(pokemon)}
      style={style}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${formatName(pokemon.name)}`}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && onClick(pokemon)
      }
    >
      <div className="card-inner">
        <span className="card-id">#{padId(pokemon.id)}</span>

        <button
          className={`card-fav ${isFavorite ? "active" : ""}`}
          onClick={handleFav}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>

        <div className="card-image-wrap">
          <div className="card-img-bg" />
          {!imgLoaded && !imgError && <div className="card-img-skeleton" />}
          {!imgError ? (
            <img
              className={`card-img ${imgLoaded ? "loaded" : ""}`}
              src={pokemon.sprite}
              alt={pokemon.name}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="card-img-fallback">?</div>
          )}
        </div>

        <div className="card-info">
          <h3 className="card-name">{formatName(pokemon.name)}</h3>
        </div>
      </div>
    </article>
  );
}
