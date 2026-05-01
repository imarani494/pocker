import { useState, useEffect, useCallback, useRef } from 'react';

const BASE_URL = 'https://pokeapi.co/api/v2';
const PAGE_SIZE = 20;

// ---- helpers ----
const getId = (url) => {
  const parts = url.replace(/\/$/, '').split('/');
  return parseInt(parts[parts.length - 1], 10);
};

const getSprite = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

// ---- cache ----
const detailCache = new Map();

export function usePokedex() {
  // ---- state ----
  const [allPokemon, setAllPokemon] = useState([]); // [{id, name, url}]
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [page, setPage] = useState(1);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pokedex-favorites') || '[]');
    } catch { return []; }
  });

  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState(null);

  const typeFilteredCache = useRef(new Map());

  // ---- persist favorites ----
  useEffect(() => {
    localStorage.setItem('pokedex-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // ---- initial fetch: all names + ids ----
  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`${BASE_URL}/pokemon?limit=1302&offset=0`);
        if (!res.ok) throw new Error('Failed to fetch Pokémon list');
        const data = await res.json();
        const mapped = data.results.map((p) => ({
          id: getId(p.url),
          name: p.name,
          url: p.url,
          sprite: getSprite(getId(p.url)),
        }));
        setAllPokemon(mapped);

        // fetch types
        const tRes = await fetch(`${BASE_URL}/type`);
        const tData = await tRes.json();
        const validTypes = tData.results
          .filter((t) => !['unknown', 'shadow'].includes(t.name))
          .map((t) => t.name);
        setTypes(validTypes);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // ---- type filter (lazy) ----
  const [typeFilteredIds, setTypeFilteredIds] = useState(null);
  const [typeLoading, setTypeLoading] = useState(false);

  useEffect(() => {
    if (!selectedType) {
      setTypeFilteredIds(null);
      return;
    }
    if (typeFilteredCache.current.has(selectedType)) {
      setTypeFilteredIds(typeFilteredCache.current.get(selectedType));
      return;
    }
    let cancelled = false;
    const fetchType = async () => {
      setTypeLoading(true);
      try {
        const res = await fetch(`${BASE_URL}/type/${selectedType}`);
        const data = await res.json();
        const ids = new Set(data.pokemon.map((p) => getId(p.pokemon.url)));
        if (!cancelled) {
          typeFilteredCache.current.set(selectedType, ids);
          setTypeFilteredIds(ids);
        }
      } catch { /* ignore */ }
      finally { if (!cancelled) setTypeLoading(false); }
    };
    fetchType();
    return () => { cancelled = true; };
  }, [selectedType]);

  // reset page on filter/search change
  useEffect(() => { setPage(1); }, [search, selectedType, showFavoritesOnly]);

  // ---- derived list ----
  const filtered = allPokemon.filter((p) => {
    if (search && !p.name.includes(search.toLowerCase().trim())) return false;
    if (selectedType && typeFilteredIds && !typeFilteredIds.has(p.id)) return false;
    if (selectedType && !typeFilteredIds) return false; // loading
    if (showFavoritesOnly && !favorites.includes(p.id)) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ---- detail view ----
  const openDetail = useCallback(async (pokemon) => {
    setDetailError(null);
    if (detailCache.has(pokemon.id)) {
      setSelectedPokemon(detailCache.get(pokemon.id));
      return;
    }
    setDetailLoading(true);
    setSelectedPokemon({ ...pokemon, _loading: true });
    try {
      const [pRes, sRes] = await Promise.all([
        fetch(`${BASE_URL}/pokemon/${pokemon.id}`),
        fetch(`${BASE_URL}/pokemon-species/${pokemon.id}`),
      ]);
      if (!pRes.ok) throw new Error('Failed to load Pokémon details');
      const pData = await pRes.json();
      let flavorText = '';
      if (sRes.ok) {
        const sData = await sRes.json();
        const entry = sData.flavor_text_entries?.find((e) => e.language.name === 'en');
        flavorText = entry?.flavor_text?.replace(/[\f\n]/g, ' ') || '';
      }
      const detail = {
        id: pokemon.id,
        name: pData.name,
        sprite: getSprite(pokemon.id),
        spriteAlt: pData.sprites?.front_default,
        types: pData.types.map((t) => t.type.name),
        stats: pData.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
        abilities: pData.abilities.map((a) => ({
          name: a.ability.name,
          hidden: a.is_hidden,
        })),
        height: pData.height,
        weight: pData.weight,
        baseExp: pData.base_experience,
        flavorText,
        moves: pData.moves.slice(0, 8).map((m) => m.move.name),
      };
      detailCache.set(pokemon.id, detail);
      setSelectedPokemon(detail);
    } catch (err) {
      setDetailError(err.message);
      setSelectedPokemon(null);
    } finally {
      setDetailLoading(false);
    }
  }, []);

  const closeDetail = useCallback(() => {
    setSelectedPokemon(null);
    setDetailError(null);
  }, []);

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }, []);

  return {
    // data
    pokemon: paginated,
    allCount: allPokemon.length,
    filteredCount: filtered.length,
    types,
    // loading
    loading,
    typeLoading,
    error,
    // filters
    search, setSearch,
    selectedType, setSelectedType,
    showFavoritesOnly, setShowFavoritesOnly,
    // pagination
    page, setPage,
    totalPages,
    // favorites
    favorites,
    toggleFavorite,
    // detail
    selectedPokemon,
    detailLoading,
    detailError,
    openDetail,
    closeDetail,
  };
}
