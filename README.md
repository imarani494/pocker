# Pokédex Lite

A polished, production-quality Pokédex web app built with React.js and the PokéAPI.

## Live Demo

> Deploy to Vercel: `npx vercel` from the project root after building.

---

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/pokedex-lite.git
cd pokedex-lite

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at **http://localhost:3000**.

### Build for Production

```bash
npm run build
```

The production-optimized bundle will be in the `build/` directory.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

---

## Features

### Mandatory Features ✅

| Feature | Implementation |
|---|---|
| **Data Fetching** | PokéAPI v2 with loading/error states |
| **Listing & Basic UI** | Responsive card grid, mobile/tablet/desktop |
| **Search** | Live search by name as user types |
| **Filter by Type** | Dropdown with all 18 Pokémon types |
| **Pagination** | 20 per page with page range navigation |
| **Favorites** | Heart toggle, persisted to localStorage |
| **Detail View** | Modal with stats, abilities, moves, flavor text |
| **Build & Deployment** | Create React App + Vercel-ready |

### Bonus Features ✅

- **Animations** — Card hover lift, floating Pokémon sprites, heartbeat on favorite, staggered grid entrance, spring-physics modal open/close, stat bar fill animation
- **SSR-ready** — Architecture is compatible with Next.js migration (hooks are pure, no browser-only side effects at module level)

---

## Tech Stack

| Technology | Version | Why |
|---|---|---|
| **React.js** | 18.2 | Component model, hooks, concurrent rendering |
| **Create React App** | 5.0 | Zero-config build, dev server, fast iteration |
| **PokéAPI** | v2 | Free, comprehensive, well-documented REST API |
| **CSS Modules + Custom CSS** | — | Full control over design system, no runtime overhead |
| Google Fonts | — | Bebas Neue, DM Sans, Space Mono — distinctive typography |

No extra UI library or state management library is used — the app is built with vanilla React hooks and CSS, keeping the bundle lean and code readable.

---

## Architecture

```
src/
├── hooks/
│   └── usePokedex.js        # All data fetching, filtering, pagination, state
├── components/
│   ├── Header.js / .css      # Top navigation
│   ├── SearchBar.js / .css   # Controlled search input
│   ├── TypeFilter.js / .css  # Type dropdown
│   ├── PokemonGrid.js / .css # Grid layout + empty/loading states
│   ├── PokemonCard.js / .css # Individual card with favorite
│   ├── Pagination.js / .css  # Page controls
│   └── PokemonModal.js / .css # Detail modal with tabs
├── utils/
│   └── typeColors.js         # Type color map, stat colors, formatters
├── styles/
│   └── global.css            # Design tokens (CSS vars), animations
├── App.js / App.css          # Root layout, hero section
└── index.js                  # ReactDOM entry point
```

### Key Design Decisions

**Single `usePokedex` hook** — All data, filters, and pagination live in one custom hook. This keeps `App.js` declarative and makes the logic easy to test or migrate to a different UI layer.

**In-memory caches** — Two Maps cache fetched data: `detailCache` for individual Pokémon details (so re-opening the same card is instant) and `typeFilteredCache` for type filter results (so switching back to a type doesn't re-fetch).

**Lazy type fetching** — The full list of 1302+ Pokémon names is fetched once on mount. Type filtering is resolved lazily — only fetching a type's Pokémon list the first time that type is selected.

**CSS Custom Properties** — The entire visual system (colors, spacing, radii, transitions) is driven by CSS variables defined in `global.css`. The modal dynamically sets `--pk-color` to the primary type color, making the modal theme itself to the Pokémon.

---

## Challenges & Solutions

**Challenge:** Filtering 1300+ Pokémon by type efficiently without loading all details.  
**Solution:** Fetch only the type endpoint (`/type/{name}`) which returns all Pokémon IDs for that type. Cross-reference against the name list with a `Set` for O(1) lookups. Cache results per type.

**Challenge:** Avoiding layout shift during image loading.  
**Solution:** Fixed-size image containers with a shimmer skeleton animation. Images start at `opacity: 0` and fade in on `onLoad`.

**Challenge:** Modal accessibility (keyboard navigation, focus trap).  
**Solution:** `Escape` key closes the modal, `role="dialog"` and `aria-modal="true"` are set, `overflow: hidden` is applied to body while open, and `focus-visible` outlines are visible for keyboard users.

---

## API Usage

The app uses the following PokéAPI endpoints:

- `GET /pokemon?limit=1302` — Initial full name/ID list
- `GET /type` — All type names for the filter dropdown  
- `GET /type/{name}` — IDs of Pokémon belonging to a type (lazy, cached)
- `GET /pokemon/{id}` — Stats, abilities, types, moves for detail view
- `GET /pokemon-species/{id}` — Flavor text / Pokédex entry
- Sprites from `raw.githubusercontent.com/PokeAPI/sprites` (official artwork)

---

## License

MIT
