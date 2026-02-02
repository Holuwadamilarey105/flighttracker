// Mock flight data
export const FLIGHTS = [
  {
    id: "BA456",
    flightNumber: "BA456",
    airline: "British Airways",
    bookingReference: "ABC123",
    aircraft: "Boeing 777",
    departure: {
      iata: "LHR",
      city: "London",
      country: "United Kingdom",
      lat: 51.4700,
      lng: -0.4543,
      scheduled: "2026-02-02T08:00:00Z",
      actual: "2026-02-02T08:15:00Z"
    },
    arrival: {
      iata: "JFK",
      city: "New York",
      country: "United States",
      lat: 40.6413,
      lng: -73.7781,
      scheduled: "2026-02-02T13:00:00Z",
      actual: null
    },
    status: "In Air",
    estimatedFlightTime: 450,
    currentProgress: 65
  },
  {
    id: "AF789",
    flightNumber: "AF789",
    airline: "Air France",
    bookingReference: "XYZ789",
    aircraft: "Airbus A380",
    departure: {
      iata: "CDG",
      city: "Paris",
      country: "France",
      lat: 49.0094,
      lng: 2.5509,
      scheduled: "2026-02-02T10:30:00Z",
      actual: "2026-02-02T10:45:00Z"
    },
    arrival: {
      iata: "LAX",
      city: "Los Angeles",
      country: "United States",
      lat: 33.9425,
      lng: -118.4081,
      scheduled: "2026-02-02T18:30:00Z",
      actual: null
    },
    status: "In Air",
    estimatedFlightTime: 570,
    currentProgress: 45
  },
  {
    id: "DL234",
    flightNumber: "DL234",
    airline: "Delta Airlines",
    bookingReference: "DEL456",
    aircraft: "Boeing 787",
    departure: {
      iata: "ATL",
      city: "Atlanta",
      country: "United States",
      lat: 33.6407,
      lng: -84.4277,
      scheduled: "2026-02-02T07:00:00Z",
      actual: "2026-02-02T07:05:00Z"
    },
    arrival: {
      iata: "MIA",
      city: "Miami",
      country: "United States",
      lat: 25.7959,
      lng: -80.2870,
      scheduled: "2026-02-02T09:00:00Z",
      actual: null
    },
    status: "In Air",
    estimatedFlightTime: 120,
    currentProgress: 85
  },
  {
    id: "LH567",
    flightNumber: "LH567",
    airline: "Lufthansa",
    bookingReference: "LUF123",
    aircraft: "Airbus A320",
    departure: {
      iata: "FRA",
      city: "Frankfurt",
      country: "Germany",
      lat: 50.0379,
      lng: 8.5622,
      scheduled: "2026-02-02T14:30:00Z",
      actual: null
    },
    arrival: {
      iata: "AMS",
      city: "Amsterdam",
      country: "Netherlands",
      lat: 52.3086,
      lng: 4.7639,
      scheduled: "2026-02-02T15:30:00Z",
      actual: null
    },
    status: "Boarding",
    estimatedFlightTime: 60,
    currentProgress: 0
  },
  {
    id: "SQ123",
    flightNumber: "SQ123",
    airline: "Singapore Airlines",
    bookingReference: "SIA789",
    aircraft: "Airbus A350",
    departure: {
      iata: "SIN",
      city: "Singapore",
      country: "Singapore",
      lat: 1.3521,
      lng: 103.8198,
      scheduled: "2026-02-02T18:00:00Z",
      actual: null
    },
    arrival: {
      iata: "SYD",
      city: "Sydney",
      country: "Australia",
      lat: -33.9461,
      lng: 151.1772,
      scheduled: "2026-02-03T08:00:00Z",
      actual: null
    },
    status: "Scheduled",
    estimatedFlightTime: 720,
    currentProgress: 0
  },
  {
    id: "EK456",
    flightNumber: "EK456",
    airline: "Emirates",
    bookingReference: "EMR234",
    aircraft: "Boeing 777-300ER",
    departure: {
      iata: "DXB",
      city: "Dubai",
      country: "United Arab Emirates",
      lat: 25.2048,
      lng: 55.2708,
      scheduled: "2026-02-02T22:00:00Z",
      actual: "2026-02-02T22:10:00Z"
    },
    arrival: {
      iata: "LHR",
      city: "London",
      country: "United Kingdom",
      lat: 51.4700,
      lng: -0.4543,
      scheduled: "2026-02-03T06:00:00Z",
      actual: null
    },
    status: "In Air",
    estimatedFlightTime: 420,
    currentProgress: 25
  }
];

export const getFlightByReference = (reference) => {
  // Get all flights including custom ones
  const allFlights = getAllFlights();
  return allFlights.find(
    (flight) =>
      flight.bookingReference.toLowerCase() === reference.toLowerCase() ||
      flight.flightNumber.toLowerCase() === reference.toLowerCase()
  );
};

export const getAllFlights = () => {
  // Combine mock flights with custom flights from localStorage
  const customFlights = JSON.parse(localStorage.getItem("customFlights") || "[]");
  return [...FLIGHTS, ...customFlights];
};

export const getCustomFlights = () => {
  return JSON.parse(localStorage.getItem("customFlights") || "[]");
};
