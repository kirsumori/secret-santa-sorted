
function Home({ onCreate, onJoin, onAlreadyInGroup }) {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <span>🎅</span> Secret Santa<span className="logo-dot">.</span>
        </div>

        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
        </div>

        <button className="nav-button" onClick={onJoin}>
          Join a group
        </button>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="tag">✨ THE MAGIC OF GIVING</div>

            <h1>
              Make this Christmas
              <span> a little more magical.</span>
            </h1>

            <p className="hero-description">
              Bring your friends together, draw secret gift
              partners and make every Christmas exchange
              unforgettable.
            </p>

            <div className="hero-actions">
              <button className="primary-button" onClick={onCreate}>
                🎁 Create a group
              </button>

              <button className="secondary-button" onClick={onJoin}>
                Join with a code →
              </button>
            </div>

            <div className="hero-note">
              🎄 Free to use · Easy to organise · Always secret
            </div>

            <div style={{ marginTop: "20px" }}>
              <button
                className="secondary-button"
                onClick={onAlreadyInGroup}
              >
                Already in a group? Return to your group →
              </button>
            </div>
          </div>

          <div className="hero-art">
            <div className="gift-card">
              <div className="gift-emoji">🎁</div>
              <div className="gift-message">
                <span>A LITTLE SURPRISE</span>
                <h2>Give joy.<br />Keep it secret.</h2>
                <p>Someone special is waiting...</p>
              </div>
              <div className="gift-stars">✦ ✧ ✦</div>
            </div>
            <div className="floating-santa">🎅</div>
            <div className="floating-snow">❄</div>
          </div>
        </section>

        <section className="how-section" id="how">
          <div className="section-heading">
            <span>THE PROCESS</span>
            <h2>Three steps. Endless joy.</h2>
            <p>Organising your Secret Santa has never been easier.</p>
          </div>

          <div className="steps">
            <div className="step-card">
              <div className="step-icon">👥</div>
              <span>01</span>
              <h3>Create your group</h3>
              <p>Invite your friends and family using a simple group code.</p>
            </div>

            <div className="step-card">
              <div className="step-icon">🎲</div>
              <span>02</span>
              <h3>Draw names secretly</h3>
              <p>Let the magic happen. Everyone gets one secret gift partner.</p>
            </div>

            <div className="step-card">
              <div className="step-icon">🎁</div>
              <span>03</span>
              <h3>Spread the happiness</h3>
              <p>Share wishlists, buy gifts and enjoy the surprise.</p>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div>
            <span className="feature-label">MADE FOR THE FESTIVE SEASON</span>
            <h2>All the magic.<br />None of the hassle.</h2>
          </div>

          <div className="feature-list">
            <p>🎯 Fair and random gift assignments</p>
            <p>🔒 Private Secret Santa identities</p>
            <p>💝 Personal gift wishlists</p>
            <p>💰 Custom gift budgets</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="logo">
          🎅 Secret Santa<span className="logo-dot">.</span>
        </div>
        <p>Made with ❤️ for the season of giving.</p>
      </footer>
    </div>
  );
}

export default Home;
