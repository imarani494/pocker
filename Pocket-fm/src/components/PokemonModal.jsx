import React, { useEffect, useState } from "react";
import {
  getTypeColor,
  getTypeBg,
  getStatColor,
  formatStatName,
  formatName,
  padId
} from "../utils/typeColors";
import "./PokemonModal.css";

const MAX_STAT = 255;

export default function PokemonModal({
  pokemon,
  isFavorite,
  onFavorite,
  onClose,
  loading,
  error
}) {
  const [imgError, setImgError] = useState(false);
  const [activeTab, setActiveTab] = useState("stats");

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    setActiveTab("stats");
    setImgError(false);
  }, [pokemon?.id]);

  const primaryType = pokemon?.types?.[0];
  const primaryColor = primaryType
    ? getTypeColor(primaryType)
    : "var(--accent)";

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={
        pokemon ? `${formatName(pokemon.name)} details` : "Pokémon details"
      }
    >
      <div className="modal-panel" style={{ "--pk-color": primaryColor }}>
        <div className="modal-header">
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {loading && !pokemon?.stats ? (
          <div className="modal-loading">
            <div className="modal-spinner" />
            <p>Loading...</p>
          </div>
        ) : error ? (
          <div className="modal-error">
            <p>Failed to load Pokémon data</p>
            <button onClick={onClose}>Close</button>
          </div>
        ) : pokemon ? (
          <>
            <div
              className="modal-hero"
              style={{ background: `${primaryColor}15` }}
            >
              <div
                className="hero-glow"
                style={{
                  background: `radial-gradient(circle at 50% 60%, ${primaryColor}25 0%, transparent 70%)`
                }}
              />

              <div className="hero-meta">
                <span className="hero-id">#{padId(pokemon.id)}</span>
                <button
                  className={`hero-fav ${isFavorite ? "active" : ""}`}
                  onClick={() => onFavorite(pokemon.id)}
                  aria-label={
                    isFavorite ? "Remove from favorites" : "Add to favorites"
                  }
                  aria-pressed={isFavorite}
                >
                  {isFavorite ? "♥" : "♡"}
                </button>
              </div>

              <div className="hero-img-wrap">
                {!imgError ? (
                  <img
                    className="hero-img"
                    src={pokemon.sprite}
                    alt={pokemon.name}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="hero-img-fallback">?</div>
                )}
              </div>

              <h2 className="hero-name">{formatName(pokemon.name)}</h2>

              <div className="hero-types">
                {pokemon.types?.map((t) => (
                  <span
                    key={t}
                    className="type-badge"
                    style={{
                      background: getTypeBg(t),
                      color: getTypeColor(t),
                      borderColor: `${getTypeColor(t)}44`
                    }}
                  >
                    {formatName(t)}
                  </span>
                ))}
              </div>

              {pokemon.flavorText && (
                <p className="hero-flavor">{pokemon.flavorText}</p>
              )}
            </div>

            <div className="quick-stats">
              <div className="qs-item">
                <span className="qs-label">Height</span>
                <span className="qs-value">
                  {(pokemon.height / 10).toFixed(1)}m
                </span>
              </div>
              <div className="qs-divider" />
              <div className="qs-item">
                <span className="qs-label">Weight</span>
                <span className="qs-value">
                  {(pokemon.weight / 10).toFixed(1)}kg
                </span>
              </div>
              <div className="qs-divider" />
              <div className="qs-item">
                <span className="qs-label">Base EXP</span>
                <span className="qs-value">{pokemon.baseExp ?? "—"}</span>
              </div>
            </div>

            <div className="modal-tabs">
              {["stats", "abilities", "moves"].map((tab) => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                  style={
                    activeTab === tab
                      ? { color: primaryColor, borderBottomColor: primaryColor }
                      : {}
                  }
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="modal-body">
              {activeTab === "stats" && (
                <div className="stats-list">
                  {pokemon.stats?.map((s) => (
                    <div className="stat-row" key={s.name}>
                      <span className="stat-name">
                        {formatStatName(s.name)}
                      </span>
                      <span
                        className="stat-val"
                        style={{ color: getStatColor(s.name) }}
                      >
                        {s.value}
                      </span>
                      <div className="stat-bar-bg">
                        <div
                          className="stat-bar-fill"
                          style={{
                            width: `${(s.value / MAX_STAT) * 100}%`,
                            background: getStatColor(s.name),
                            boxShadow: `0 0 8px ${getStatColor(s.name)}66`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "abilities" && (
                <div className="abilities-list">
                  {pokemon.abilities?.map((a) => (
                    <div key={a.name} className="ability-item">
                      <span className="ability-name">{formatName(a.name)}</span>
                      {a.hidden && <span className="ability-tag">Hidden</span>}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "moves" && (
                <div className="moves-list">
                  {pokemon.moves?.map((m) => (
                    <span key={m} className="move-chip">
                      {formatName(m)}
                    </span>
                  ))}
                  <span className="moves-note">Showing first 8 moves</span>
                </div>
              )}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
