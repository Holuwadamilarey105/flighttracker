// Utility functions for flight tracking

export const calculateFlightProgress = (flight) => {
  const now = new Date();

  const depScheduled = flight.departure && flight.departure.scheduled ? new Date(flight.departure.scheduled) : null;
  const depActual = flight.departure && flight.departure.actual ? new Date(flight.departure.actual) : null;
  const arrScheduled = flight.arrival && flight.arrival.scheduled ? new Date(flight.arrival.scheduled) : null;
  const arrActual = flight.arrival && flight.arrival.actual ? new Date(flight.arrival.actual) : null;

  // Use actual times if available, otherwise fall back to scheduled
  const departureTime = depActual || depScheduled || now;
  const arrivalTime = arrActual || arrScheduled || new Date(departureTime.getTime() + (flight.estimatedFlightTime || 60) * 60000);

  let totalDuration = arrivalTime - departureTime;
  if (!totalDuration || totalDuration <= 0) {
    // fallback to estimated flight time in minutes
    totalDuration = (flight.estimatedFlightTime || 60) * 60000;
  }

  const elapsedTime = now - departureTime;
  let progress = (elapsedTime / totalDuration) * 100;
  progress = Math.max(0, Math.min(100, progress));

  // derive a status based on timestamps
  let derivedStatus = "Not Departed";

  // If arrival actual time exists and is in the past -> Arrived
  if (arrActual && now >= arrActual) {
    derivedStatus = "Arrived";
  }
  // If flight has not recorded an actual departure yet
  else if (!depActual) {
    const timeToDep = depScheduled ? depScheduled - now : Infinity;
    const boardingWindowMs = 30 * 60 * 1000; // 30 minutes

    if (timeToDep === Infinity) {
      derivedStatus = "Not Departed";
    } else if (timeToDep > boardingWindowMs) {
      derivedStatus = "Not Departed";
    } else if (timeToDep > 0) {
      derivedStatus = "Boarding";
    } else {
      // scheduled time passed but no actual recorded -> mark as Departed
      derivedStatus = "Departed";
    }
  }
  // If flight has an actual departure recorded, infer in-flight/landing/arrived from progress
  else {
    if (progress >= 100) derivedStatus = "Arrived";
    else if (progress >= 95) derivedStatus = "Landing";
    else if (progress >= 10) derivedStatus = "In Air";
    else derivedStatus = "Departed";
  }

  // Respect explicit admin-set status unless it's the default "Scheduled"
  const manualStatus = flight.status;
  const status = manualStatus && manualStatus !== "Scheduled" ? manualStatus : derivedStatus;

  // Apply explicit progress overrides for certain statuses per user request
  let finalProgress = progress;

  if (status === "Boarding") {
    finalProgress = 0;
  } else if (status === "In Air") {
    finalProgress = 40;
  } else if (status === "Landing") {
    finalProgress = 80;
  } else if (status === "Arrived") {
    finalProgress = 100;
  } else if (status === "Delayed") {
    // paused: use stored currentProgress if available, otherwise keep derived progress
    finalProgress = (typeof flight.currentProgress === "number") ? flight.currentProgress : progress;
  }

  finalProgress = Math.max(0, Math.min(100, finalProgress));

  return { progress: finalProgress, status };
};

// Haversine interpolation for smooth lat/lng movement
export const interpolateCoordinates = (lat1, lng1, lat2, lng2, progress) => {
  const p = progress / 100;
  
  // Convert to radians
  const lat1Rad = (lat1 * Math.PI) / 180;
  const lng1Rad = (lng1 * Math.PI) / 180;
  const lat2Rad = (lat2 * Math.PI) / 180;
  const lng2Rad = (lng2 * Math.PI) / 180;
  
  // Calculate angular distance
  const dLat = lat2Rad - lat1Rad;
  const dLng = lng2Rad - lng1Rad;
  
  // Haversine formula
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.asin(Math.sqrt(a));
  
  // Calculate intermediate point
  const A = Math.sin((1 - p) * c) / Math.sin(c);
  const B = Math.sin(p * c) / Math.sin(c);
  
  const x = A * Math.cos(lat1Rad) * Math.cos(lng1Rad) + B * Math.cos(lat2Rad) * Math.cos(lng2Rad);
  const y = A * Math.cos(lat1Rad) * Math.sin(lng1Rad) + B * Math.cos(lat2Rad) * Math.sin(lng2Rad);
  const z = A * Math.sin(lat1Rad) + B * Math.sin(lat2Rad);
  
  const latRad = Math.atan2(z, Math.sqrt(x * x + y * y));
  const lngRad = Math.atan2(y, x);
  
  const lat = (latRad * 180) / Math.PI;
  const lng = (lngRad * 180) / Math.PI;
  
  return { lat, lng };
};

// Calculate bearing for aircraft rotation
export const calculateBearing = (lat1, lng1, lat2, lng2) => {
  const lat1Rad = (lat1 * Math.PI) / 180;
  const lat2Rad = (lat2 * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  
  const y = Math.sin(dLng) * Math.cos(lat2Rad);
  const x =
    Math.cos(lat1Rad) * Math.sin(lat2Rad) -
    Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(dLng);
  
  const bearing = (Math.atan2(y, x) * 180) / Math.PI;
  return (bearing + 360) % 360;
};

// Format time display
export const formatTime = (isoString) => {
  if (!isoString) return "N/A";
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC"
  });
};

// Format duration
export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

// Calculate distance in km using Haversine formula
export const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.asin(Math.sqrt(a));
  return Math.round(R * c);
};
