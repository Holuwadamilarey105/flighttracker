import React from "react";
import "./HomePage.css";

const HomePage = ({ onStartTracking, onAdminLogin, onAbout, onHelp }) => {
  return (
    <div className="home-page">
      {/* Navigation */}
      <nav className="home-nav">
        <div className="nav-brand">✈️ Flight Tracking</div>
        <div className="nav-buttons">
          <button className="nav-link-btn" onClick={onAbout} title="About">
            About
          </button>
          <button className="nav-link-btn" onClick={onHelp} title="Help">
            Help
          </button>
          <button className="admin-login-nav-btn" onClick={onAdminLogin}>
            Admin
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Track Your Flight in Real-Time</h1>
          <p>Monitor aircraft movement, flight status, and estimated arrival times with our live flight tracking system</p>
          <button className="cta-button" onClick={onStartTracking}>
            Start Tracking Now
          </button>
        </div>
        <div className="hero-illustration">
          <div className="plane-animation">✈️</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Flight Tracker?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🗺️</div>
            <h3>Live Map Tracking</h3>
            <p>Watch your aircraft move in real-time on an interactive map with route visualization</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⏱️</div>
            <h3>Real-Time Updates</h3>
            <p>Get instant status updates including boarding, departure, in-air position, and arrival</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Detailed Information</h3>
            <p>Access comprehensive flight details including aircraft type, duration, and route information</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Easy Search</h3>
            <p>Search flights by flight number or booking reference for quick access to your flight</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Access flight tracking from any device - desktop, tablet, or mobile</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Fast & Reliable</h3>
            <p>Lightweight and fast-loading platform powered by modern web technologies</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Search Your Flight</h3>
            <p>Enter your flight number or booking reference</p>
          </div>

          <div className="step-arrow">→</div>

          <div className="step">
            <div className="step-number">2</div>
            <h3>View Live Map</h3>
            <p>See your aircraft location on the interactive map</p>
          </div>

          <div className="step-arrow">→</div>

          <div className="step">
            <div className="step-number">3</div>
            <h3>Track Status</h3>
            <p>Monitor real-time flight status and arrival time</p>
          </div>
        </div>
      </section>

      {/* Sample Flights Section */}
      <section className="sample-flights">
        <h2>Available Sample Flights</h2>
        <div className="flights-showcase">
          <div className="sample-flight">
            <div className="flight-num">BA456</div>
            <div className="flight-route">LHR → JFK</div>
            <div className="flight-status">In Air</div>
          </div>

          <div className="sample-flight">
            <div className="flight-num">AF789</div>
            <div className="flight-route">CDG → LAX</div>
            <div className="flight-status">In Air</div>
          </div>

          <div className="sample-flight">
            <div className="flight-num">DL234</div>
            <div className="flight-route">ATL → MIA</div>
            <div className="flight-status">In Air</div>
          </div>

          <div className="sample-flight">
            <div className="flight-num">SQ123</div>
            <div className="flight-route">SIN → SYD</div>
            <div className="flight-status">Scheduled</div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <h2>Ready to Track Your Flight?</h2>
        <p>Get instant access to real-time flight information</p>
        <button className="cta-button-large" onClick={onStartTracking}>
          Go to Flight Tracker
        </button>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>✈️ Flight Tracker © 2026</p>
      </footer>
    </div>
  );
};

export default HomePage;
