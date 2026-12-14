
import { useState } from 'react';
import './App.css';

const cuisines = [
  'Burgers',
  'Pizza',
  'Asian',
  'Brunch',
  'Italian',
  'Middle Eastern',
  'Desserts',
];

function WheatMascot() {
  return (
    <div className="wheat-stage">
      <div className="wheat-character">
        <svg
          viewBox="0 0 160 190"
          className="wheat-svg"
          shapeRendering="crispEdges"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Wheat stalk */}
          <g fill="#EBA52D" stroke="#153B2E" strokeWidth="4"
             strokeLinejoin="round">
            <path d="M75 140 L78 80 L85 48 L94 24 L103 38 L94 59 L89 85 L89 140Z"/>

            {/* Wheat grains */}
            <path d="M82 83 L55 68 L48 50 L68 54 L85 72Z"/>
            <path d="M87 65 L65 45 L67 27 L84 38 L94 56Z"/>
            <path d="M91 49 L86 25 L101 8 L110 29 L104 48Z"/>
            <path d="M97 69 L113 46 L133 43 L127 62 L105 81Z"/>
            <path d="M85 100 L59 88 L52 71 L73 76 L88 91Z"/>
          </g>

          {/* Face */}
          <rect x="69" y="103" width="40" height="25" fill="#EBA52D"/>
          <rect x="76" y="110" width="6" height="6" fill="#153B2E"/>
          <rect x="96" y="110" width="6" height="6" fill="#153B2E"/>
          <rect x="85" y="120" width="12" height="4" fill="#153B2E"/>

          {/* Arms */}
          <g stroke="#153B2E" strokeWidth="5" fill="none"
             strokeLinecap="square">
            <path d="M72 115 L49 105 L39 88"/>
            <path d="M108 115 L126 102 L133 83"/>
          </g>

          {/* Shoes */}
          <g fill="#153B2E">
            <rect x="63" y="147" width="10" height="25"/>
            <rect x="95" y="147" width="10" height="25"/>
            <rect x="53" y="167" width="27" height="9"/>
            <rect x="92" y="167" width="27" height="9"/>
          </g>

          {/* Sunglasses */}
          <g fill="#153B2E">
            <rect x="70" y="103" width="18" height="9"/>
            <rect x="93" y="103" width="18" height="9"/>
            <rect x="87" y="106" width="6" height="3"/>
          </g>
        </svg>
      </div>

      <span className="wheat-caption">
        Gluten? Not on my watch.
      </span>
    </div>
  );
}

function App() {
  const [search, setSearch] = useState('');
  const [halal, setHalal] = useState(false);
  const [glutenFree, setGlutenFree] = useState(false);

  return (
    <main>
      <header className="navbar">
        <a className="logo" href="#">sufra.</a>

        <span className="tagline">
          Halal & gluten-free, made easy.
        </span>

        <nav>
          <a className="active" href="#">Home</a>
          <a href="#explore">Explore</a>
          <a href="#saved">Saved</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-icons">
          <a href="#search" aria-label="Search">⌕</a>
          <a href="#saved" aria-label="Saved places">♧</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>
            Find food that
            <br />
            works for you.
          </h1>

          <p className="hero-description">
            Explore restaurants, cafés and eats that are
            both halal and gluten-free friendly.
          </p>

          <div className="search-area" id="search">
            <div className="search-input">
              <span>⌕</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by restaurant, cuisine or area"
              />
            </div>

            <div className="filters">
              <label>
                <input
                  type="checkbox"
                  checked={halal}
                  onChange={(e) => setHalal(e.target.checked)}
                />
                Halal
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={glutenFree}
                  onChange={(e) => setGlutenFree(e.target.checked)}
                />
                Gluten-free
              </label>
            </div>

            <button
              className="primary-button"
              onClick={() => {
                document.getElementById('explore')?.scrollIntoView({
                  behavior: 'smooth'
                });
              }}
            >
              Explore restaurants <span>→</span>
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <WheatMascot />
        </div>
      </section>

      <section className="quick-links" id="explore">
        <a href="#cuisines" className="quick-card sage">
          <span className="card-icon">◎</span>
          <div>
            <h2>Explore</h2>
            <p>Discover restaurants near you
              <br />and find new favourites.</p>
          </div>
          <span className="arrow">→</span>
        </a>

        <a href="#cuisines" className="quick-card beige">
          <span className="card-icon">♨</span>
          <div>
            <h2>Browse by cuisine</h2>
            <p>From casual bites to
              <br />new favourites.</p>
          </div>
          <span className="arrow">→</span>
        </a>

        <a href="#saved" className="quick-card beige">
          <span className="card-icon">♧</span>
          <div>
            <h2>Saved places</h2>
            <p>Your bookmarked restaurants
              <br />and go-to spots.</p>
          </div>
          <span className="arrow">→</span>
        </a>
      </section>

      <section className="cuisine-section" id="cuisines">
        <div className="section-heading">
          <h2>Popular cuisines</h2>
          <a href="#explore">View all cuisines →</a>
        </div>

        <div className="cuisine-list">
          {cuisines.map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => setSearch(cuisine)}
              className="cuisine-pill"
            >
              {cuisine}
            </button>
          ))}
        </div>
      </section>

      <footer id="about">
        <div className="footer-logo">sufra.</div>
        <p>Inclusive dining, without the guesswork.</p>
      </footer>
    </main>
  );
}

export default App;
