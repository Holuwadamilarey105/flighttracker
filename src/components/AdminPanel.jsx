import React, { useState, useEffect } from "react";
import "./AdminPanel.css";

const generateTrackingNumber = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  let tracking = "";
  
  // 2 random letters
  tracking += letters.charAt(Math.floor(Math.random() * letters.length));
  tracking += letters.charAt(Math.floor(Math.random() * letters.length));
  
  // 4 random numbers
  for (let i = 0; i < 4; i++) {
    tracking += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }
  
  return tracking;
};

const AdminPanel = ({ onAddFlight, onNavigateHome }) => {
  const [formData, setFormData] = useState({
    flightNumber: "",
    airline: "",
    aircraft: "",
    bookingReference: "",
    
    departureIata: "",
    departureCity: "",
    departureCountry: "",
    departureLat: "",
    departureLng: "",
    departureScheduled: "",
    
    arrivalIata: "",
    arrivalCity: "",
    arrivalCountry: "",
    arrivalLat: "",
    arrivalLng: "",
    arrivalScheduled: "",
    
    estimatedFlightTime: ""
  });

  const [trackingNumber, setTrackingNumber] = useState("");
  const [generatedFlights, setGeneratedFlights] = useState([]);

  // Load persisted custom flights on mount so generated flights persist across refresh
  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("customFlights") || "[]");
    setGeneratedFlights(existing);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenerateTracking = () => {
    const newTracking = generateTrackingNumber();
    setTrackingNumber(newTracking);
    setFormData(prev => ({
      ...prev,
      bookingReference: newTracking
    }));
  };

  const handleAddFlight = (e) => {
    e.preventDefault();

    if (!formData.flightNumber || !formData.airline || !formData.departureIata || !formData.arrivalIata) {
      alert("Please fill in all required fields");
      return;
    }

    const newFlight = {
      id: formData.flightNumber,
      flightNumber: formData.flightNumber,
      airline: formData.airline,
      aircraft: formData.aircraft,
      bookingReference: formData.bookingReference || generateTrackingNumber(),
      departure: {
        iata: formData.departureIata,
        city: formData.departureCity,
        country: formData.departureCountry,
        lat: parseFloat(formData.departureLat),
        lng: parseFloat(formData.departureLng),
        scheduled: formData.departureScheduled,
        actual: new Date().toISOString()
      },
      arrival: {
        iata: formData.arrivalIata,
        city: formData.arrivalCity,
        country: formData.arrivalCountry,
        lat: parseFloat(formData.arrivalLat),
        lng: parseFloat(formData.arrivalLng),
        scheduled: formData.arrivalScheduled,
        actual: null
      },
      status: "Scheduled",
      estimatedFlightTime: parseInt(formData.estimatedFlightTime) || 300,
      currentProgress: 0
    };

    // Save to localStorage
    const existingFlights = JSON.parse(localStorage.getItem("customFlights") || "[]");
    existingFlights.push(newFlight);
    localStorage.setItem("customFlights", JSON.stringify(existingFlights));

    // Add to list of generated flights (UI)
    setGeneratedFlights(prev => [...prev, newFlight]);

    // Call parent callback so tracker can refresh
    if (onAddFlight) {
      onAddFlight(newFlight);
    }

    // Reset form
    setFormData({
      flightNumber: "",
      airline: "",
      aircraft: "",
      bookingReference: "",
      departureIata: "",
      departureCity: "",
      departureCountry: "",
      departureLat: "",
      departureLng: "",
      departureScheduled: "",
      arrivalIata: "",
      arrivalCity: "",
      arrivalCountry: "",
      arrivalLat: "",
      arrivalLng: "",
      arrivalScheduled: "",
      estimatedFlightTime: ""
    });
    setTrackingNumber("");

    alert(`Flight ${newFlight.flightNumber} added successfully!\nTracking: ${newFlight.bookingReference}`);
  };

  // Update flight status for a generated flight and persist change
  const updateFlightStatus = (flightId, newStatus) => {
    const updated = generatedFlights.map((f) => {
      if (f.id === flightId) {
        const copy = { ...f, status: newStatus };
        // If marking as arrived, set progress to 100 and actual arrival time
        if (newStatus === "Arrived") {
          copy.currentProgress = 100;
          copy.arrival = { ...copy.arrival, actual: new Date().toISOString() };
        }
        // If marking as Departed, set progress small and set actual departure
        if (newStatus === "Departed") {
          copy.currentProgress = Math.max(copy.currentProgress || 0, 5);
          copy.departure = { ...copy.departure, actual: new Date().toISOString() };
        }
        return copy;
      }
      return f;
    });

    setGeneratedFlights(updated);
    // Persist back to localStorage
    localStorage.setItem("customFlights", JSON.stringify(updated));
    // Notify parent so search lists refresh
    if (onAddFlight) onAddFlight();
  };

  // Delete a flight from the list and localStorage
  const deleteFlight = (flightId) => {
    if (window.confirm("Are you sure you want to delete this flight?")) {
      const updated = generatedFlights.filter((f) => f.id !== flightId);
      setGeneratedFlights(updated);
      // Persist back to localStorage
      localStorage.setItem("customFlights", JSON.stringify(updated));
      // Notify parent so search lists refresh
      if (onAddFlight) onAddFlight();
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>✈️ Flight Admin Panel</h1>
        <div className="admin-header-buttons">
          <button className="home-btn" onClick={onNavigateHome}>
            ← Back to Home
          </button>
          <button className="logout-btn" onClick={() => {
            localStorage.removeItem("adminLoggedIn");
            onNavigateHome();
          }}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-container">
        {/* Add Flight Form */}
        <div className="admin-form-section">
          <h2>Add New Flight</h2>
          
          <form onSubmit={handleAddFlight} className="admin-form">
            {/* Flight Info */}
            <fieldset>
              <legend>Flight Information</legend>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Flight Number *</label>
                  <input
                    type="text"
                    name="flightNumber"
                    value={formData.flightNumber}
                    onChange={handleInputChange}
                    placeholder="e.g., BA456"
                    autoComplete="off"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Airline *</label>
                  <input
                    type="text"
                    name="airline"
                    value={formData.airline}
                    onChange={handleInputChange}
                    placeholder="e.g., British Airways"
                    autoComplete="off"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Aircraft</label>
                  <input
                    type="text"
                    name="aircraft"
                    value={formData.aircraft}
                    onChange={handleInputChange}
                    placeholder="e.g., Boeing 777"
                    autoComplete="off"
                  />
                </div>
                <div className="form-group">
                  <label>Estimated Flight Time (minutes)</label>
                  <input
                    type="number"
                    name="estimatedFlightTime"
                    value={formData.estimatedFlightTime}
                    onChange={handleInputChange}
                    placeholder="e.g., 450"
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="form-group full">
                <label>Booking Reference / Tracking Number</label>
                <div className="tracking-input-group">
                  <input
                    type="text"
                    name="bookingReference"
                    value={formData.bookingReference}
                    onChange={handleInputChange}
                    placeholder="Auto-generated or enter custom"
                    autoComplete="off"
                  />
                  <button
                    type="button"
                    className="generate-btn"
                    onClick={handleGenerateTracking}
                  >
                    Generate
                  </button>
                </div>
              </div>
            </fieldset>

            {/* Departure Info */}
            <fieldset>
              <legend>Departure</legend>
              
              <div className="form-row">
                <div className="form-group">
                  <label>IATA Code *</label>
                  <input
                    type="text"
                    name="departureIata"
                    value={formData.departureIata}
                    onChange={handleInputChange}
                    placeholder="e.g., LHR"
                    maxLength="3"
                    autoComplete="off"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="departureCity"
                    value={formData.departureCity}
                    onChange={handleInputChange}
                    placeholder="e.g., London"
                    autoComplete="off"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    name="departureCountry"
                    value={formData.departureCountry}
                    onChange={handleInputChange}
                    placeholder="e.g., United Kingdom"
                    autoComplete="off"
                  />
                </div>
                <div className="form-group">
                  <label>Scheduled Time</label>
                  <input
                    type="datetime-local"
                    name="departureScheduled"
                    value={formData.departureScheduled}
                    onChange={handleInputChange}
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Latitude *</label>
                  <input
                    type="number"
                    step="0.0001"
                    name="departureLat"
                    value={formData.departureLat}
                    onChange={handleInputChange}
                    placeholder="e.g., 51.4700"
                    autoComplete="off"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Longitude *</label>
                  <input
                    type="number"
                    step="0.0001"
                    name="departureLng"
                    value={formData.departureLng}
                    onChange={handleInputChange}
                    placeholder="e.g., -0.4543"
                    autoComplete="off"
                    required
                  />
                </div>
              </div>
            </fieldset>

            {/* Arrival Info */}
            <fieldset>
              <legend>Arrival</legend>
              
              <div className="form-row">
                <div className="form-group">
                  <label>IATA Code *</label>
                  <input
                    type="text"
                    name="arrivalIata"
                    value={formData.arrivalIata}
                    onChange={handleInputChange}
                    placeholder="e.g., JFK"
                    maxLength="3"
                    autoComplete="off"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="arrivalCity"
                    value={formData.arrivalCity}
                    onChange={handleInputChange}
                    placeholder="e.g., New York"
                    autoComplete="off"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    name="arrivalCountry"
                    value={formData.arrivalCountry}
                    onChange={handleInputChange}
                    placeholder="e.g., United States"
                    autoComplete="off"
                  />
                </div>
                <div className="form-group">
                  <label>Scheduled Time</label>
                  <input
                    type="datetime-local"
                    name="arrivalScheduled"
                    value={formData.arrivalScheduled}
                    onChange={handleInputChange}
                    autoComplete="off"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Latitude *</label>
                  <input
                    type="number"
                    step="0.0001"
                    name="arrivalLat"
                    value={formData.arrivalLat}
                    onChange={handleInputChange}
                    placeholder="e.g., 40.6413"
                    autoComplete="off"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Longitude *</label>
                  <input
                    type="number"
                    step="0.0001"
                    name="arrivalLng"
                    value={formData.arrivalLng}
                    onChange={handleInputChange}
                    placeholder="e.g., -73.7781"
                    autoComplete="off"
                    required
                  />
                </div>
              </div>
            </fieldset>

            <button type="submit" className="submit-btn">
              Add Flight
            </button>
          </form>
        </div>

        {/* Generated Flights List */}
        <div className="admin-flights-section">
          <h2>Generated Flights ({generatedFlights.length})</h2>
          
          {generatedFlights.length === 0 ? (
            <p className="empty-message">No flights added yet</p>
          ) : (
            <div className="flights-list">
              {generatedFlights.map((flight) => (
                <div key={flight.id} className="flight-card">
                  <div className="flight-header">
                    <h3>{flight.flightNumber}</h3>
                    <span className="airline">{flight.airline}</span>
                  </div>
                  
                  <div className="flight-details">
                    <div className="detail">
                      <span className="label">Tracking:</span>
                      <span className="value">{flight.bookingReference}</span>
                    </div>
                    <div className="detail">
                      <span className="label">Route:</span>
                      <span className="value">{flight.departure.iata} → {flight.arrival.iata}</span>
                    </div>
                    <div className="detail">
                      <span className="label">Aircraft:</span>
                      <span className="value">{flight.aircraft}</span>
                    </div>
                    <div className="detail">
                      <span className="label">Duration:</span>
                      <span className="value">{flight.estimatedFlightTime} min</span>
                    </div>
                  </div>

                  <div className="status-control">
                    <label>Update Status:</label>
                    <select
                      value={flight.status}
                      onChange={(e) => updateFlightStatus(flight.id, e.target.value)}
                    >
                      <option>Scheduled</option>
                      <option>Boarding</option>
                      <option>Departed</option>
                      <option>In Air</option>
                      <option>Delayed</option>
                      <option>Landing</option>
                      <option>Arrived</option>
                    </select>
                    <button
                      className="delete-btn"
                      onClick={() => deleteFlight(flight.id)}
                      title="Delete flight"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
