import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  calculateFlightProgress,
  interpolateCoordinates,
  calculateBearing
} from "../utils/flightUtils";
import "./FlightMap.css";

// Fix Leaflet default icon issue in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom aircraft icon
const createAircraftIcon = (bearing) => {
  return L.divIcon({
    className: "aircraft-icon",
    html: `<div style="transform: rotate(${bearing}deg); font-size: 32px; line-height: 32px;">✈</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
};

const FlightMap = ({ selectedFlight }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const aircraftMarker = useRef(null);
  const routeLine = useRef(null);
  const departureMarker = useRef(null);
  const arrivalMarker = useRef(null);
  const [mapReady, setMapReady] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) {
      console.warn("Map container not ready");
      return;
    }

    try {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }

      map.current = L.map(mapContainer.current, {
        center: [39.8283, -98.5795],
        zoom: 4,
        preferCanvas: true
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
      }).addTo(map.current);

      setMapReady(true);
    } catch (error) {
      console.error("Failed to initialize map:", error);
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  // Update flight position
  useEffect(() => {
    if (!map.current || !mapReady || !selectedFlight) return;

    const updateFlightPosition = () => {
      const { progress, status } = calculateFlightProgress(selectedFlight);

      const currentCoords = interpolateCoordinates(
        selectedFlight.departure.lat,
        selectedFlight.departure.lng,
        selectedFlight.arrival.lat,
        selectedFlight.arrival.lng,
        progress
      );

      const bearing = calculateBearing(
        selectedFlight.departure.lat,
        selectedFlight.departure.lng,
        selectedFlight.arrival.lat,
        selectedFlight.arrival.lng
      );

      // Update or create aircraft marker
      if (aircraftMarker.current) {
        aircraftMarker.current.setLatLng(currentCoords);
        aircraftMarker.current.setIcon(createAircraftIcon(bearing));
      } else {
        aircraftMarker.current = L.marker(currentCoords, {
          icon: createAircraftIcon(bearing)
        }).addTo(map.current);

        aircraftMarker.current.bindPopup(
          `<b>${selectedFlight.flightNumber}</b><br>${status}`
        );
      }

      // Create route line if doesn't exist
      if (!routeLine.current) {
        const routeCoordinates = [
          [selectedFlight.departure.lat, selectedFlight.departure.lng],
          [selectedFlight.arrival.lat, selectedFlight.arrival.lng]
        ];
        routeLine.current = L.polyline(routeCoordinates, {
          color: "#3B82F6",
          weight: 2,
          opacity: 0.7,
          dashArray: "5, 5"
        }).addTo(map.current);
      }

      // Add departure marker
      if (!departureMarker.current) {
        departureMarker.current = L.marker(
          [selectedFlight.departure.lat, selectedFlight.departure.lng],
          {
            icon: L.icon({
              iconUrl:
                "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI4IiBmaWxsPSIjMTBCOTgxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiPkQ8L3RleHQ+PC9zdmc+",
              iconSize: [32, 32],
              iconAnchor: [16, 16],
              className: "departure-marker"
            })
          }
        )
          .addTo(map.current)
          .bindPopup(`<b>${selectedFlight.departure.iata}</b><br>${selectedFlight.departure.city}`);
      }

      // Add arrival marker
      if (!arrivalMarker.current) {
        arrivalMarker.current = L.marker(
          [selectedFlight.arrival.lat, selectedFlight.arrival.lng],
          {
            icon: L.icon({
              iconUrl:
                "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI4IiBmaWxsPSIjRUY0NDQ0Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiPkE8L3RleHQ+PC9zdmc+",
              iconSize: [32, 32],
              iconAnchor: [16, 16],
              className: "arrival-marker"
            })
          }
        )
          .addTo(map.current)
          .bindPopup(`<b>${selectedFlight.arrival.iata}</b><br>${selectedFlight.arrival.city}`);
      }

      // Fit bounds to show entire route
      const bounds = L.latLngBounds(
        [selectedFlight.departure.lat, selectedFlight.departure.lng],
        [selectedFlight.arrival.lat, selectedFlight.arrival.lng]
      );
      map.current.fitBounds(bounds, { padding: [50, 50] });
    };

    updateFlightPosition();
    const interval = setInterval(updateFlightPosition, 1000);

    return () => {
      clearInterval(interval);
      if (aircraftMarker.current) {
        map.current.removeLayer(aircraftMarker.current);
        aircraftMarker.current = null;
      }
      if (routeLine.current) {
        map.current.removeLayer(routeLine.current);
        routeLine.current = null;
      }
      if (departureMarker.current) {
        map.current.removeLayer(departureMarker.current);
        departureMarker.current = null;
      }
      if (arrivalMarker.current) {
        map.current.removeLayer(arrivalMarker.current);
        arrivalMarker.current = null;
      }
    };
  }, [selectedFlight, mapReady]);

  return (
    <div className="flight-map-container">
      <div className="flight-map" ref={mapContainer}></div>
    </div>
  );
};

export default FlightMap;
