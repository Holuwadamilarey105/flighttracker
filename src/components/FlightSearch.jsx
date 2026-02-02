import React, { useState } from "react";
import { getFlightByReference, getAllFlights } from "../data/flights";
import "./FlightSearch.css";

const FlightSearch = ({ onFlightSelect, selectedFlight, onHomeClick }) => {
  const [searchInput, setSearchInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const handleInputChange = (e) => {
    const value = e.target.value.toUpperCase();
    setSearchInput(value);

    if (value.length > 0) {
      const filtered = getAllFlights().filter(
        (flight) =>
          flight.flightNumber.startsWith(value) ||
          flight.bookingReference.startsWith(value)
      );
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchInput) return;

    const flight = getFlightByReference(searchInput);
    if (flight) {
      onFlightSelect(flight);
      setSearchInput("");
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (flight) => {
    onFlightSelect(flight);
    setSearchInput("");
    setShowSuggestions(false);
  };

  return (
    <div className="flight-search">
      <div className="search-header">
        <div className="header-left">
          <button className="home-btn" onClick={onHomeClick} title="Back to Home">
            ← Home
          </button>
          <div>
            <h1>✈️ Flight Tracker</h1>
            <p>Track your flight in real-time</p>
          </div>
        </div>
        {/* Admin button removed from tracker view (only shown on Home page) */}
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            placeholder="Enter Flight Number (e.g., BA456) or Booking Ref (e.g., ABC123)"
            value={searchInput}
            onChange={handleInputChange}
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.map((flight) => (
              <div
                key={flight.id}
                className={`suggestion-item ${
                  selectedFlight?.id === flight.id ? "active" : ""
                }`}
                onClick={() => handleSuggestionClick(flight)}
              >
                <div className="suggestion-main">
                  <strong>{flight.flightNumber}</strong> - {flight.airline}
                </div>
                <div className="suggestion-sub">
                  {flight.departure.iata} → {flight.arrival.iata} • {flight.status}
                </div>
              </div>
            ))}
          </div>
        )}
      </form>

      {selectedFlight && (
        <div className="selected-flight-info">
          <div className="flight-badge">
            <span className="flight-number">{selectedFlight.flightNumber}</span>
            <span className="flight-status">{selectedFlight.status}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlightSearch;
