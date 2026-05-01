import React from "react";
import { usePokedex } from "./hooks/usePokedex";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import TypeFilter from "./components/TypeFilter";
import PokemonGrid from "./components/PokemonGrid";
import Pagination from "./components/Pagination.jsx";
import PokemonModal from "./components/PokemonModal.jsx";
import "./styles/global.css";
import "./App.css";

export default function App() {
  const {
    pokemon,
    allCount,
    filteredCount,
    types,
    loading,
    typeLoading,
    error,
    search,
    setSearch,
    selectedType,
    setSelectedType,
    showFavoritesOnly,
    setShowFavoritesOnly,
    page,
    setPage,
    totalPages,
    favorites,
    toggleFavorite,
    selectedPokemon,
    detailLoading,
    detailError,
    openDetail,
    closeDetail
  } = usePokedex();

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-pokeball">
          <div className="pb-top" />
          <div className="pb-middle" />
          <div className="pb-bottom" />
          <div className="pb-center" />
        </div>
        <p className="loading-text">Loading Pokédex...</p>
        <p className="loading-sub">
          Fetching all {allCount > 0 ? allCount : "1000+"} Pokémon
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <div className="error-icon">!</div>
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  const hasFilters = search || selectedType || showFavoritesOnly;

  return (
    <div className="app">
      <Header
        favoriteCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavorites={() => setShowFavoritesOnly((v) => !v)}
      />

      <main className="app-main">
        <div className="app-hero">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-circle c1" />
            <div className="hero-circle c2" />
            <div className="hero-circle c3" />
          </div>
          <h1 className="hero-headline">
            <span className="hero-hl-1">Explore</span>
            <span className="hero-hl-2">Every</span>
            <span className="hero-hl-3">Pokémon</span>
          </h1>
          <p className="hero-count">
            <span className="count-num">{allCount.toLocaleString()}</span>
            <span className="count-label">species in the database</span>
          </p>
        </div>

        <div className="app-controls">
          <SearchBar
            value={search}
            onChange={setSearch}
            resultCount={filteredCount}
          />
          <TypeFilter
            types={types}
            selected={selectedType}
            onChange={setSelectedType}
          />
        </div>

        {hasFilters && (
          <div className="filter-status">
            <span className="filter-count">
              {filteredCount.toLocaleString()} result
              {filteredCount !== 1 ? "s" : ""}
              {selectedType && ` · ${selectedType}`}
              {search && ` · "${search}"`}
              {showFavoritesOnly && " · Favorites"}
            </span>
            <button
              className="filter-clear"
              onClick={() => {
                setSearch("");
                setSelectedType("");
                setShowFavoritesOnly(false);
              }}
            >
              Clear all
            </button>
          </div>
        )}

        <PokemonGrid
          pokemon={pokemon}
          favorites={favorites}
          onFavorite={toggleFavorite}
          onSelect={openDetail}
          typeLoading={typeLoading}
        />

        <Pagination
          page={page}
          totalPages={totalPages}
          onPage={(p) => {
            setPage(p);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          filteredCount={filteredCount}
        />
      </main>

      {(selectedPokemon || detailLoading) && (
        <PokemonModal
          pokemon={selectedPokemon}
          isFavorite={
            selectedPokemon ? favorites.includes(selectedPokemon.id) : false
          }
          onFavorite={toggleFavorite}
          onClose={closeDetail}
          loading={detailLoading}
          error={detailError}
        />
      )}
    </div>
  );
}
