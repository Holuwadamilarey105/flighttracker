import React, { useState, useEffect } from "react";
import HomePage from "./components/HomePage";
import FlightSearch from "./components/FlightSearch";
import FlightMap from "./components/FlightMap";
import FlightDetails from "./components/FlightDetails";
import AdminPanel from "./components/AdminPanel";
import AdminLogin from "./components/AdminLogin";
import AboutPage from "./components/AboutPage";
import HelpPage from "./components/HelpPage";
import { getAllFlights } from "./data/flights";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home"); // home, tracker, admin-login, admin, about, help
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [allFlights, setAllFlights] = useState([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    // Load flights from data + custom flights from localStorage every time
    // This ensures newly added flights are immediately available
    const mockFlights = getAllFlights();
    setAllFlights(mockFlights);

    // Check if admin is already logged in
    const adminLoggedIn = localStorage.getItem("adminLoggedIn");
    if (adminLoggedIn === "true") {
      setIsAdminLoggedIn(true);
    }
  }, []);

  const handleAddFlight = (newFlight) => {
    // Refresh all flights including the newly added one
    const updatedFlights = getAllFlights();
    setAllFlights(updatedFlights);
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setCurrentPage("admin");
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("adminLoggedIn");
    setCurrentPage("home");
  };

  // Home Page View
  if (currentPage === "home") {
    return (
      <HomePage
        onStartTracking={() => setCurrentPage("tracker")}
        onAdminLogin={() => setCurrentPage("admin-login")}
        onAbout={() => setCurrentPage("about")}
        onHelp={() => setCurrentPage("help")}
      />
    );
  }

  // About Page View
  if (currentPage === "about") {
    return (
      <AboutPage onNavigateHome={() => setCurrentPage("home")} />
    );
  }

  // Help Page View
  if (currentPage === "help") {
    return (
      <HelpPage onNavigateHome={() => setCurrentPage("home")} />
    );
  }

  // Admin Login View
  if (currentPage === "admin-login") {
    return (
      <AdminLogin onLoginSuccess={handleAdminLoginSuccess} />
    );
  }

  // Admin Panel View
  if (currentPage === "admin" && isAdminLoggedIn) {
    return (
      <div className="admin-wrapper">
        <AdminPanel
          onAddFlight={handleAddFlight}
          onNavigateHome={() => {
            handleAdminLogout();
          }}
        />
      </div>
    );
  }

  // Flight Tracker View
  return (
    <div className="app">
      <div className="app-container">
        {/* Search Section */}
        <div className="search-section">
          <FlightSearch
            onFlightSelect={setSelectedFlight}
            selectedFlight={selectedFlight}
            onHomeClick={() => setCurrentPage("home")}
          />
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Map Section */}
          <div className="map-section">
            <FlightMap selectedFlight={selectedFlight} />
          </div>

          {/* Details Section */}
          <div className="details-section">
            <FlightDetails flight={selectedFlight} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <p>✈️ Flight Tracker © 2026</p>
      </footer>
    </div>
  );
}

export default App;
