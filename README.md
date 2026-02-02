# ✈️ Flight Tracker

A frontend-only flight tracking web application built with React and Leaflet. Track real-time flight movements with live animation, map visualization, and detailed flight information.

## Features

✈️ **Real-time Flight Tracking**
- Search for flights by flight number or booking reference
- Live aircraft animation using Leaflet maps
- Smooth interpolated movement along flight routes

📊 **Flight Status Tracking**
- Automatic status updates: Scheduled → Boarding → Departed → In Air → Landing → Arrived
- Progress bar showing flight completion percentage
- Real-time remaining flight time

🗺️ **Interactive Map**
- OpenStreetMap-based visualization (no API key required)
- Animated aircraft icon rotating to flight direction
- Route lines showing flight paths
- Departure (green) and arrival (red) airport markers
- Popup information on hover/click

📱 **Responsive Design**
- Desktop, tablet, and mobile optimized
- Touch-friendly interface
- Adaptive layout for all screen sizes

💾 **Mock Data**
- 6 sample flights with realistic international routes
- Local data storage (no backend required)
- Easy to customize with your own flight data

## Tech Stack

- **React 19** - UI framework with functional components and hooks
- **Leaflet** - Open-source map library
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling with gradients and animations
- **JavaScript ES6+** - Modern JavaScript features

## Project Structure

```
flightTrackin/
├── src/
│   ├── components/
│   │   ├── FlightSearch.jsx      # Search bar and flight selection
│   │   ├── FlightSearch.css
│   │   ├── FlightMap.jsx         # Leaflet map with animation
│   │   ├── FlightMap.css
│   │   ├── FlightDetails.jsx     # Flight information display
│   │   └── FlightDetails.css
│   ├── data/
│   │   └── flights.js            # Mock flight data
│   ├── utils/
│   │   └── flightUtils.js        # Helper functions
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Global styles
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Base styles
├── index.html                    # HTML template
├── vite.config.js               # Vite configuration
├── netlify.toml                 # Netlify deployment config
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download the project:
```bash
cd flightTrackin
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Usage

1. **Search for a Flight**
   - Enter a flight number (e.g., `BA456`) or booking reference (e.g., `ABC123`)
   - Click Search or select from suggestions

2. **Watch Live Animation**
   - The aircraft animates in real-time across the map
   - Route shows the flight path from departure to arrival
   - Map automatically centers on the flight

3. **View Flight Details**
   - Right panel shows comprehensive flight information
   - Progress bar indicates flight completion
   - Status updates automatically (Scheduled → In Air → Arrived)
   - Remaining flight time counts down in real-time

## Mock Flight Data

The app includes 6 sample international flights:

| Flight | Route | Status |
|--------|-------|--------|
| BA456 | London → New York | In Air |
| AF789 | Paris → Los Angeles | In Air |
| DL234 | Atlanta → Miami | In Air |
| LH567 | Frankfurt → Amsterdam | Boarding |
| SQ123 | Singapore → Sydney | Scheduled |
| EK456 | Dubai → London | In Air |

Edit `src/data/flights.js` to add your own flights.

## Customizing Flight Data

Add new flights to `src/data/flights.js`:

```javascript
{
  id: "XX999",
  flightNumber: "XX999",
  airline: "Your Airline",
  bookingReference: "BOOK123",
  aircraft: "Aircraft Type",
  departure: {
    iata: "DXB",
    city: "Dubai",
    country: "UAE",
    lat: 25.2048,
    lng: 55.2708,
    scheduled: "2026-02-02T08:00:00Z",
    actual: "2026-02-02T08:15:00Z"
  },
  arrival: {
    iata: "LHR",
    city: "London",
    country: "UK",
    lat: 51.4700,
    lng: -0.4543,
    scheduled: "2026-02-02T12:00:00Z",
    actual: null
  },
  status: "In Air",
  estimatedFlightTime: 420,
  currentProgress: 50
}
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Key Features Explanation

### Flight Progress Calculation
- Calculates elapsed time from departure to current time
- Compares against scheduled flight duration
- Updates status automatically based on progress percentage

### Aircraft Animation
- Uses Haversine formula for accurate great-circle path interpolation
- Rotates aircraft icon toward next waypoint using bearing calculation
- Updates every 1 second for smooth movement

### Status Updates
- **Scheduled** (0%): Flight hasn't departed yet
- **Boarding** (0-5%): Passengers boarding
- **Departed** (5-10%): Taking off
- **In Air** (10-95%): Cruising altitude
- **Landing** (95-100%): Descent and approach
- **Arrived** (100%): Landed

## Deployment to Netlify

### Option 1: Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

### Option 2: GitHub Integration (Recommended)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/flight-tracker.git
git push -u origin main
```

2. Visit [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select GitHub and your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click Deploy

### Option 3: Manual Deploy (Drag & Drop)

1. Build the project:
```bash
npm run build
```

2. Visit [Netlify](https://netlify.com) and drag the `dist` folder into the deployment area

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- React functional components with hooks
- Efficient re-rendering with proper dependency management
- Leaflet map cleanup on component unmount
- CSS animations instead of JavaScript transitions
- Optimized Haversine interpolation

## Accessibility

- Semantic HTML
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast color scheme
- Readable font sizes and spacing

## License

MIT - Feel free to use this project for personal or commercial purposes.

## Future Enhancements

- [ ] Real airline data integration (optional)
- [ ] Multiple flight tracking simultaneously
- [ ] Flight history and past flight tracking
- [ ] Advanced filters (airline, route, aircraft type)
- [ ] Weather overlay on map
- [ ] Airplane specs and photos
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Passenger seat maps
- [ ] Real-time push notifications

## Contributing

Feel free to fork, modify, and improve this project!

## Support

For issues, questions, or suggestions, please create an issue on GitHub.

---

**Built with ❤️ using React & Leaflet**

**Last Updated:** February 2, 2026
