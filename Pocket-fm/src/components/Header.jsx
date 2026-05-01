import React from "react";
import "./Header.css";

export default function Header({
  favoriteCount,
  showFavoritesOnly,
  onToggleFavorites
}) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="pokeball-icon" aria-hidden="true">
            <div className="pb-top" />
            <div className="pb-middle" />
            <div className="pb-bottom" />
            <div className="pb-center" />
          </div>
          <div className="brand-text">
            <span className="brand-title">POKÉDEX</span>
            <span className="brand-sub">LITE</span>
          </div>
        </div>

        <nav className="header-nav">
          <button
            className={`fav-toggle ${showFavoritesOnly ? "active" : ""}`}
            onClick={onToggleFavorites}
            aria-pressed={showFavoritesOnly}
            title="Toggle favorites"
          >
            <span className="fav-icon" aria-hidden="true">
              {showFavoritesOnly ? "♥" : "♡"}
            </span>
            <span className="fav-label">Favorites</span>
            {favoriteCount > 0 && (
              <span className="fav-badge">{favoriteCount}</span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
