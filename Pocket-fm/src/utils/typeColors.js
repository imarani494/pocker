export const TYPE_COLORS = {
  normal: '#9099a1',
  fire: '#ff6b35',
  water: '#4d9de0',
  grass: '#59c174',
  electric: '#ffd500',
  ice: '#74d7e8',
  fighting: '#d62839',
  poison: '#a040a0',
  ground: '#c9a227',
  flying: '#9b72cf',
  psychic: '#ff5a8e',
  bug: '#92c31c',
  rock: '#b5a241',
  ghost: '#715998',
  dragon: '#6f35fc',
  dark: '#705848',
  steel: '#6aaed3',
  fairy: '#f4b8e4',
};

export const TYPE_BG = {
  normal: 'rgba(144,153,161,0.18)',
  fire: 'rgba(255,107,53,0.18)',
  water: 'rgba(77,157,224,0.18)',
  grass: 'rgba(89,193,116,0.18)',
  electric: 'rgba(255,213,0,0.18)',
  ice: 'rgba(116,215,232,0.18)',
  fighting: 'rgba(214,40,57,0.18)',
  poison: 'rgba(160,64,160,0.18)',
  ground: 'rgba(201,162,39,0.18)',
  flying: 'rgba(155,114,207,0.18)',
  psychic: 'rgba(255,90,142,0.18)',
  bug: 'rgba(146,195,28,0.18)',
  rock: 'rgba(181,162,65,0.18)',
  ghost: 'rgba(113,89,152,0.18)',
  dragon: 'rgba(111,53,252,0.18)',
  dark: 'rgba(112,88,72,0.18)',
  steel: 'rgba(106,174,211,0.18)',
  fairy: 'rgba(244,184,228,0.18)',
};

export const getTypeColor = (type) => TYPE_COLORS[type] || '#9099a1';
export const getTypeBg = (type) => TYPE_BG[type] || 'rgba(144,153,161,0.15)';

export const STAT_COLORS = {
  hp: '#ff5959',
  attack: '#f5ac78',
  defense: '#faf078',
  'special-attack': '#9db7f5',
  'special-defense': '#a7db8d',
  speed: '#fa92b2',
};

export const getStatColor = (name) => STAT_COLORS[name] || '#8888aa';

export const formatStatName = (name) => {
  const map = {
    hp: 'HP',
    attack: 'ATK',
    defense: 'DEF',
    'special-attack': 'SP.ATK',
    'special-defense': 'SP.DEF',
    speed: 'SPD',
  };
  return map[name] || name.toUpperCase();
};

export const formatName = (name) =>
  name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export const padId = (id) => String(id).padStart(4, '0');
