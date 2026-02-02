import React from "react";
import "./AboutPage.css";

const AboutPage = ({ onNavigateHome }) => {
  return (
    <div className="about-page">
      {/* Navigation */}
      <nav className="about-nav">
        <div className="nav-brand">✈️ Flight Tracker</div>
        <button className="nav-back-btn" onClick={onNavigateHome}>
          ← Back to Home
        </button>
      </nav>

      {/* About Content */}
      <div className="about-container">
        <section className="about-hero">
          <h1>About Flight Tracker</h1>
          <p className="intro">
            Real-time flight tracking simulation powered by React and Leaflet maps
          </p>
        </section>

        <section className="about-content">
          <div className="content-card">
            <h2>🎯 Our Mission</h2>
            <p>
              Flight Tracker provides a modern, intuitive platform for monitoring aircraft movement
              and flight status in real-time. Our mission is to deliver accurate, up-to-date flight
              information with an engaging user experience.
            </p>
          </div>

          <div className="content-card">
            <h2>✨ Key Features</h2>
            <ul>
              <li><strong>Live Map Tracking:</strong> Watch your aircraft move across an interactive map</li>
              <li><strong>Real-Time Updates:</strong> Instant status updates including boarding, departure, and arrival</li>
              <li><strong>Detailed Information:</strong> Access comprehensive flight details and route information</li>
              <li><strong>Easy Search:</strong> Find flights by number or booking reference</li>
              <li><strong>Admin Panel:</strong> Create and manage custom flights with status updates</li>
              <li><strong>Responsive Design:</strong> Works seamlessly on desktop, tablet, and mobile devices</li>
            </ul>
          </div>

          <div className="content-card">
            <h2>🛠 Technology Stack</h2>
            <p>
              Flight Tracker is built using modern web technologies:
            </p>
            <ul>
              <li><strong>React:</strong> A JavaScript library for building user interfaces</li>
              <li><strong>Leaflet:</strong> An open-source JavaScript library for interactive maps</li>
              <li><strong>OpenStreetMap:</strong> Free and open-source map data</li>
              <li><strong>Vite:</strong> A modern build tool for fast development</li>
            </ul>
          </div>

          <div className="content-card">
            <h2>📊 How It Works</h2>
            <ol>
              <li>Search for a flight using its number or booking reference</li>
              <li>View the aircraft's current location on the interactive map</li>
              <li>Monitor real-time flight status and estimated arrival time</li>
              <li>Access detailed flight information including duration, distance, and aircraft type</li>
              <li>Track progress with a visual progress bar</li>
            </ol>
          </div>

          <div className="content-card">
            <h2>🔒 Data Privacy</h2>
            <p>
              This application uses mock data for demonstration purposes only. No real flight data
              or personal information is collected, stored, or transmitted. All data is stored locally
              in your browser using localStorage.
            </p>
          </div>

          <div className="content-card">
            <h2>👨‍💻 Development</h2>
            <p>
              Flight Tracker is a demonstration project showcasing modern web development practices
              including responsive design, real-time updates, interactive maps, and state management.
            </p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="about-footer">
        <p>✈️ Flight Tracker © 2026</p>
      </footer>
    </div>
  );
};

export default AboutPage;
