import React from "react";
import "./HelpPage.css";

const HelpPage = ({ onNavigateHome }) => {
  return (
    <div className="help-page">
      {/* Navigation */}
      <nav className="help-nav">
        <div className="nav-brand">✈️ Flight Tracker</div>
        <button className="nav-back-btn" onClick={onNavigateHome}>
          ← Back to Home
        </button>
      </nav>

      {/* Help Content */}
      <div className="help-container">
        <section className="help-hero">
          <h1>Help & Support</h1>
          <p className="intro">
            Find answers to common questions and learn how to use Flight Tracker
          </p>
        </section>

        <section className="help-content">
          <div className="faq-section">
            <h2>❓ Frequently Asked Questions</h2>

            <div className="faq-item">
              <h3>How do I search for a flight?</h3>
              <p>
                Click "Start Tracking Now" on the home page and enter a flight number (e.g., BA456)
                or booking reference in the search box. Results will appear as you type, or click
                the Search button to find your flight.
              </p>
            </div>

            <div className="faq-item">
              <h3>What information can I see about a flight?</h3>
              <p>
                You can view:
              </p>
              <ul>
                <li>Current flight status (Scheduled, Boarding, Departed, In Air, Landing, Arrived)</li>
                <li>Aircraft location on the live map</li>
                <li>Flight progress as a percentage</li>
                <li>Departure and arrival cities and times</li>
                <li>Aircraft type and flight duration</li>
                <li>Total distance and estimated remaining time</li>
              </ul>
            </div>

            <div className="faq-item">
              <h3>How often does the flight information update?</h3>
              <p>
                Flight information updates every second. The aircraft position is smoothly
                interpolated based on the elapsed time and total flight duration.
              </p>
            </div>

            <div className="faq-item">
              <h3>Can I add my own flights?</h3>
              <p>
                Yes! Click the "Admin" button on the home page and log in with the password
                provided. In the admin panel, you can create custom flights with specific
                departure and arrival locations, times, and aircraft information. Your custom
                flights will be searchable and will persist across browser sessions.
              </p>
            </div>

            <div className="faq-item">
              <h3>How do I access the admin panel?</h3>
              <p>
                Go to the home page and click the "Admin" button in the navigation. Enter the
                admin password to log in. Once logged in, you can add flights and manage their
                statuses from the admin panel.
              </p>
            </div>

            <div className="faq-item">
              <h3>Can I change a flight's status?</h3>
              <p>
                Yes! In the admin panel, you can see all flights you've created and use the
                status dropdown to change their status to Scheduled, Boarding, Departed, In Air,
                Delayed, Landing, or Arrived. Status changes are saved automatically.
              </p>
            </div>

            <div className="faq-item">
              <h3>What does "Delayed" status do?</h3>
              <p>
                When you set a flight to "Delayed", the progress bar will pause at its current
                position. This simulates a delayed flight that is not making progress toward arrival.
              </p>
            </div>

            <div className="faq-item">
              <h3>Is this real flight data?</h3>
              <p>
                No. Flight Tracker uses mock/simulated data for demonstration purposes only.
                This is not a real flight tracking system and does not connect to actual airline
                databases or flight information systems.
              </p>
            </div>

            <div className="faq-item">
              <h3>Can I use this on my mobile phone?</h3>
              <p>
                Yes! Flight Tracker is fully responsive and works on mobile phones, tablets, and
                desktop computers. The interface automatically adapts to different screen sizes.
              </p>
            </div>

            <div className="faq-item">
              <h3>Will my custom flights be saved if I close the browser?</h3>
              <p>
                Yes! Custom flights are saved in your browser's local storage, so they will
                persist even after you close and reopen your browser. They are stored only on
                your device and not on any server.
              </p>
            </div>
          </div>

          <div className="guide-section">
            <h2>📖 User Guide</h2>

            <div className="guide-item">
              <h3>Getting Started</h3>
              <ol>
                <li>Visit the Flight Tracker home page</li>
                <li>Click "Start Tracking Now" to go to the tracker</li>
                <li>Use the search box to find a flight by number or booking reference</li>
                <li>Click on a flight in the suggestions to view its details</li>
              </ol>
            </div>

            <div className="guide-item">
              <h3>Understanding Flight Status</h3>
              <table className="status-table">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Meaning</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Not Departed</td>
                    <td>Flight hasn't departed yet</td>
                    <td>0%</td>
                  </tr>
                  <tr>
                    <td>Boarding</td>
                    <td>Passengers are boarding the aircraft</td>
                    <td>0%</td>
                  </tr>
                  <tr>
                    <td>Departed</td>
                    <td>Aircraft has just departed</td>
                    <td>~5-10%</td>
                  </tr>
                  <tr>
                    <td>In Air</td>
                    <td>Aircraft is flying</td>
                    <td>40%</td>
                  </tr>
                  <tr>
                    <td>Landing</td>
                    <td>Aircraft is preparing to land</td>
                    <td>80%</td>
                  </tr>
                  <tr>
                    <td>Arrived</td>
                    <td>Flight has arrived at destination</td>
                    <td>100%</td>
                  </tr>
                  <tr>
                    <td>Delayed</td>
                    <td>Flight is delayed (progress paused)</td>
                    <td>Variable</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="guide-item">
              <h3>Using the Map</h3>
              <ul>
                <li><strong>Zoom:</strong> Use your mouse wheel or pinch on touch devices to zoom in/out</li>
                <li><strong>Pan:</strong> Click and drag to move around the map</li>
                <li><strong>Aircraft Marker:</strong> The airplane icon shows the current location</li>
                <li><strong>Route:</strong> The blue line shows the flight path from departure to arrival</li>
                <li><strong>Click Markers:</strong> Click on the aircraft or location markers to see details</li>
              </ul>
            </div>

            <div className="guide-item">
              <h3>Admin Features</h3>
              <ol>
                <li>Click "Admin" on the home page and log in</li>
                <li>Fill in the flight details (number, airline, departure, arrival, etc.)</li>
                <li>Click "Generate" to create a random tracking number, or enter one manually</li>
                <li>Click "Add Flight" to create the flight</li>
                <li>Your flight will appear in the "Generated Flights" section</li>
                <li>Use the status dropdown to update the flight status</li>
                <li>Log out and the flight will remain searchable</li>
              </ol>
            </div>
          </div>

          <div className="support-section">
            <h2>💡 Tips & Tricks</h2>
            <ul>
              <li>Use the search suggestions dropdown to quickly find flights</li>
              <li>Bookmark this page for quick access to real-time flight tracking</li>
              <li>Try creating flights between different countries to see long intercontinental routes</li>
              <li>Use the admin panel to test different flight statuses and see how progress updates</li>
              <li>The map supports touch gestures on mobile devices for better interaction</li>
              <li>Flight times are displayed in UTC timezone for consistency</li>
            </ul>
          </div>

          <div className="troubleshoot-section">
            <h2>🔧 Troubleshooting</h2>

            <div className="troubleshoot-item">
              <h3>Flight not found</h3>
              <p>
                Make sure you've entered the correct flight number or booking reference. Try
                searching for one of the sample flights like BA456 or AF789.
              </p>
            </div>

            <div className="troubleshoot-item">
              <h3>Map not loading</h3>
              <p>
                Check your internet connection as the map requires access to OpenStreetMap tiles.
                Try refreshing the page or clearing your browser cache.
              </p>
            </div>

            <div className="troubleshoot-item">
              <h3>Custom flights disappeared</h3>
              <p>
                Custom flights are stored in your browser's local storage. If you cleared your
                browser history or cache, they may have been deleted. Try creating them again.
              </p>
            </div>

            <div className="troubleshoot-item">
              <h3>Admin login not working</h3>
              <p>
                Make sure you're entering the correct password. If you forget it, check the
                admin login page or contact the administrator.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="help-footer">
        <p>✈️ Flight Tracker © 2026</p>
      </footer>
    </div>
  );
};

export default HelpPage;
