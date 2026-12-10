import { useMemo, useState } from "react";

const pokemon = [
  { id: 1, name: "Bulbasaur", types: ["Planta", "Veneno"], color: "#77c99a", height: "0.7 m", weight: "6.9 kg", description: "Una semilla misteriosa crece en su espalda desde que nace. La semilla va creciendo poco a poco." },
  { id: 4, name: "Charmander", types: ["Fuego"], color: "#ffad79", height: "0.6 m", weight: "8.5 kg", description: "La llama de su cola indica su estado de ánimo. Si está sano, arde con más intensidad." },
  { id: 7, name: "Squirtle", types: ["Agua"], color: "#78bde8", height: "0.5 m", weight: "9.0 kg", description: "Se refugia en su caparazón y dispara chorros de agua con gran precisión." },
  { id: 25, name: "Pikachu", types: ["Eléctrico"], color: "#f4d45c", height: "0.4 m", weight: "6.0 kg", description: "Almacena electricidad en las mejillas y la libera cuando se siente amenazado." },
  { id: 39, name: "Jigglypuff", types: ["Normal", "Hada"], color: "#f2a9c5", height: "0.5 m", weight: "5.5 kg", description: "Su dulce canción puede dormir a cualquiera que la escuche." },
  { id: 52, name: "Meowth", types: ["Normal"], color: "#e9c27b", height: "0.4 m", weight: "4.2 kg", description: "Le encanta recoger objetos brillantes y atesorarlos en su guarida." },
  { id: 54, name: "Psyduck", types: ["Agua"], color: "#f2d879", height: "0.8 m", weight: "19.6 kg", description: "Cuando le duele la cabeza, libera poderes psíquicos sin darse cuenta." },
  { id: 94, name: "Gengar", types: ["Fantasma", "Veneno"], color: "#9b85c9", height: "1.5 m", weight: "40.5 kg", description: "Se esconde entre las sombras y disfruta asustando a los viajeros." },
  { id: 133, name: "Eevee", types: ["Normal"], color: "#d8aa7b", height: "0.3 m", weight: "6.5 kg", description: "Su inestable código genético le permite evolucionar de muchas formas." },
  { id: 143, name: "Snorlax", types: ["Normal"], color: "#83a9bf", height: "2.1 m", weight: "460.0 kg", description: "Puede dormir todo el día y solo se despierta para comer." },
  { id: 150, name: "Mewtwo", types: ["Psíquico"], color: "#b296c9", height: "2.0 m", weight: "122.0 kg", description: "Un Pokémon creado mediante manipulación genética. Su poder es extraordinario." },
  { id: 151, name: "Mew", types: ["Psíquico"], color: "#e9a9c8", height: "0.4 m", weight: "4.0 kg", description: "Tan raro que muchos expertos lo consideran un mito." },
];

const types = ["Todos", "Planta", "Veneno", "Fuego", "Agua", "Eléctrico", "Normal", "Hada", "Fantasma", "Psíquico"];
const artwork = (id) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
const pokemonNumber = (id) => `#${String(id).padStart(3, "0")}`;

function App() {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState("Todos");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  const visiblePokemon = useMemo(() => pokemon.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(query.trim().toLowerCase())
      || pokemonNumber(item.id).includes(query.trim());
    const matchesType = selectedType === "Todos" || item.types.includes(selectedType);
    const matchesFavorites = !showFavorites || favorites.includes(item.id);
    return matchesSearch && matchesType && matchesFavorites;
  }), [query, selectedType, showFavorites, favorites]);

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id)
      ? current.filter((favorite) => favorite !== id)
      : [...current, id]);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand-mark" href="#" aria-label="Pokédex, inicio">
          <span className="brand-icon"><span /></span>
          <span className="brand-name">Poke<span>dex</span></span>
        </a>
        <div className="side-label">MENÚ</div>
        <nav className="side-nav" aria-label="Navegación principal">
          <button className={!showFavorites ? "nav-item active" : "nav-item"} onClick={() => setShowFavorites(false)}>
            <span className="nav-icon">◈</span> Pokédex
          </button>
          <button className={showFavorites ? "nav-item active" : "nav-item"} onClick={() => setShowFavorites(true)}>
            <span className="nav-icon">♡</span> Favoritos
            {favorites.length > 0 && <span className="favorite-count">{favorites.length}</span>}
          </button>
        </nav>
        <div className="sidebar-note">
          <div className="note-ball"><span /></div>
          <p>¡Hazte con todos!</p>
          <span>Tu aventura empieza aquí.</span>
        </div>
        <div className="sidebar-footer">Hecho para entrenadores <span>✦</span></div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Inicio</span><b>/</b> {showFavorites ? "Favoritos" : "Pokédex"}</div>
          <div className="trainer"><span className="trainer-avatar">T</span><span>Entrenador</span><span className="trainer-chevron">⌄</span></div>
        </header>

        <div className="content-wrap">
          <section className="welcome">
            <div className="welcome-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> TU GUÍA POKÉMON</span>
              <h1>{showFavorites ? "Tus favoritos" : <>Descubre tu próximo<br /><span>Pokémon favorito.</span></>}</h1>
              <p>Explora, aprende y encuentra a todos tus compañeros de aventura.</p>
              <div className="welcome-stats">
                <div><strong>{String(pokemon.length).padStart(2, "0")}</strong><span>Pokémon</span></div>
                <i />
                <div><strong>09</strong><span>Tipos</span></div>
                <i />
                <div><strong>{String(favorites.length).padStart(2, "0")}</strong><span>Favoritos</span></div>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-spark spark-one">✦</div>
              <div className="hero-spark spark-two">✧</div>
              <img src={artwork(25)} alt="" />
              <span className="hero-caption">#025 · PIKACHU</span>
            </div>
          </section>

          <section className="catalog" aria-label="Catálogo Pokémon">
            <div className="catalog-heading">
              <div>
                <span className="section-kicker">CATÁLOGO</span>
                <h2>{showFavorites ? "Pokémon guardados" : "Todos los Pokémon"} <span className="result-count">{visiblePokemon.length}</span></h2>
              </div>
              <label className="search-box">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar Pokémon..." aria-label="Buscar Pokémon por nombre o número" />
                <kbd>/</kbd>
              </label>
            </div>

            <div className="type-filters" aria-label="Filtrar por tipo">
              {types.map((type) => (
                <button key={type} className={`type-filter ${selectedType === type ? "selected" : ""}`} onClick={() => setSelectedType(type)}>
                  {type !== "Todos" && <span className={`type-dot type-${type.toLowerCase()}`} />}
                  {type}
                </button>
              ))}
            </div>

            {visiblePokemon.length > 0 ? (
              <div className="pokemon-grid">
                {visiblePokemon.map((item) => (
                  <article className="pokemon-card" key={item.id} style={{ "--card-color": item.color }}>
                    <button className="card-open" onClick={() => setSelectedPokemon(item)} aria-label={`Ver detalles de ${item.name}`}>
                      <div className="card-art">
                        <span className="card-number">{pokemonNumber(item.id)}</span>
                        <span className="card-watermark" aria-hidden="true">✦</span>
                        <img src={artwork(item.id)} alt={item.name} loading="lazy" />
                      </div>
                      <div className="card-info">
                        <div className="card-title-row"><h3>{item.name}</h3><span className="card-arrow">↗</span></div>
                        <div className="card-types">{item.types.map((type) => <span className={`pokemon-type type-${type.toLowerCase()}`} key={type}>{type}</span>)}</div>
                      </div>
                    </button>
                    <button
                      className={`favorite-button ${favorites.includes(item.id) ? "is-favorite" : ""}`}
                      onClick={() => toggleFavorite(item.id)}
                      aria-label={favorites.includes(item.id) ? `Quitar ${item.name} de favoritos` : `Añadir ${item.name} a favoritos`}
                      aria-pressed={favorites.includes(item.id)}
                    >♥</button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state"><span>◌</span><h3>No encontramos Pokémon</h3><p>Prueba otra búsqueda o cambia el filtro.</p></div>
            )}
          </section>
          <footer className="page-footer">Datos e ilustraciones de <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokéAPI</a> <span>·</span> Diseñado con ♥ para fans Pokémon</footer>
        </div>
      </section>

      {selectedPokemon && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedPokemon(null); }}>
          <section className="pokemon-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setSelectedPokemon(null)} aria-label="Cerrar detalles">×</button>
            <div className="modal-art" style={{ "--card-color": selectedPokemon.color }}>
              <span>{pokemonNumber(selectedPokemon.id)}</span>
              <img src={artwork(selectedPokemon.id)} alt={selectedPokemon.name} />
            </div>
            <div className="modal-info">
              <span className="section-kicker">FICHA POKÉMON</span>
              <h2 id="modal-title">{selectedPokemon.name}</h2>
              <div className="card-types">{selectedPokemon.types.map((type) => <span className={`pokemon-type type-${type.toLowerCase()}`} key={type}>{type}</span>)}</div>
              <p>{selectedPokemon.description}</p>
              <div className="modal-measurements"><div><strong>{selectedPokemon.height}</strong><span>Altura</span></div><div><strong>{selectedPokemon.weight}</strong><span>Peso</span></div></div>
              <button className="modal-favorite" onClick={() => toggleFavorite(selectedPokemon.id)}>
                {favorites.includes(selectedPokemon.id) ? "♥  En tus favoritos" : "♡  Añadir a favoritos"}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
