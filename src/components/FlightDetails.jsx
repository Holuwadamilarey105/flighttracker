import React, { useEffect, useState } from "react";
import {
  calculateFlightProgress,
  formatTime,
  formatDuration,
  calculateDistance
} from "../utils/flightUtils";
import "./FlightDetails.css";

const FlightDetails = ({ flight }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("N/A");
  const [remainingTime, setRemainingTime] = useState(0);

  useEffect(() => {
    if (!flight) return;

    const updateDetails = () => {
      const { progress: p, status: s } = calculateFlightProgress(flight);
      setProgress(p);
      setStatus(s);

      const departureTime = new Date(flight.departure.actual || flight.departure.scheduled);
      const arrivalTime = new Date(flight.arrival.scheduled);
      const now = new Date();
      const remaining = Math.max(0, Math.ceil((arrivalTime - now) / 60000));
      setRemainingTime(remaining);
    };

    updateDetails();
    const interval = setInterval(updateDetails, 1000);
    return () => clearInterval(interval);
  }, [flight]);

  if (!flight) {
    return (
      <div className="flight-details">
        <div className="empty-state">
          <p>👉 Search for a flight to see details</p>
        </div>
      </div>
    );
  }

  const distance = calculateDistance(
    flight.departure.lat,
    flight.departure.lng,
    flight.arrival.lat,
    flight.arrival.lng
  );

  const statusColor = {
    "Scheduled": "#6B7280",
    "Not Departed": "#6B7280",
    "Boarding": "#F59E0B",
    "Departed": "#3B82F6",
    "In Air": "#06B6D4",
    "Landing": "#EC4899",
    "Delayed": "#EF4444",
    "Arrived": "#10B981"
  };

  return (
    <div className="flight-details">
      <div className="details-header">
        <div className="flight-main-info">
          <h2>{flight.flightNumber}</h2>
          <p className="airline">{flight.airline}</p>
        </div>
        <div className="status-badge" style={{ backgroundColor: statusColor[status] }}>
          {status}
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="progress-text">{Math.round(progress)}% Complete</p>
      </div>

      <div className="details-grid">
        <div className="detail-card">
          <h3>Departure</h3>
          <p className="iata">{flight.departure.iata}</p>
          <p className="city">{flight.departure.city}</p>
          <p className="time">
            <span className="label">Scheduled:</span>
            {formatTime(flight.departure.scheduled)}
          </p>
          <p className="time">
            <span className="label">Actual:</span>
            {formatTime(flight.departure.actual)}
          </p>
        </div>

        <div className="detail-card">
          <h3>Arrival</h3>
          <p className="iata">{flight.arrival.iata}</p>
          <p className="city">{flight.arrival.city}</p>
          <p className="time">
            <span className="label">Scheduled:</span>
            {formatTime(flight.arrival.scheduled)}
          </p>
          <p className="time">
            <span className="label">Estimated:</span>
            {remainingTime > 0
              ? new Date(Date.now() + remainingTime * 60000).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "UTC"
                })
              : formatTime(flight.arrival.scheduled)}
          </p>
        </div>

        <div className="detail-card">
          <h3>Flight Info</h3>
          <p>
            <span className="label">Aircraft:</span> {flight.aircraft}
          </p>
          <p>
            <span className="label">Distance:</span> {distance} km
          </p>
          <p>
            <span className="label">Duration:</span> {formatDuration(flight.estimatedFlightTime)}
          </p>
          <p>
            <span className="label">Booking Ref:</span> {flight.bookingReference}
          </p>
        </div>

        <div className="detail-card">
          <h3>Flight Timeline</h3>
          <p>
            <span className="label">Time Remaining:</span>{" "}
            {remainingTime > 0 ? formatDuration(remainingTime) : "Landed"}
          </p>
          <p>
            <span className="label">Altitude:</span>{" "}
            {status === "In Air" ? "35,000 ft" : "-"}
          </p>
          <p>
            <span className="label">Speed:</span>{" "}
            {status === "In Air" ? "450 kts" : "-"}
          </p>
          <p>
            <span className="label">Seat:</span> 12A
          </p>
        </div>
      </div>

      <div className="flight-stats">
        <div className="stat">
          <span className="stat-label">Booking Reference</span>
          <span className="stat-value">{flight.bookingReference}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Status</span>
          <span className="stat-value">{status}</span>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;
