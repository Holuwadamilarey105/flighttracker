# ✈️ Flight Tracker

A professional, full-featured flight tracking web application built with React, Leaflet, and modern web technologies. Track live flights on an interactive map with real-time aircraft positioning, status updates, and admin management capabilities.

## 🌟 Features

### User Features
- **Interactive Leaflet Map**: Real-time flight visualization on OpenStreetMap with smooth animations
- **Aircraft Animation**: Smooth interpolated movement with bearing-based rotation
- **Flight Search**: Prefix-matching search to find flights by number or destination
- **Flight Details**: Comprehensive flight information including position, altitude, and timeline
- **Status Tracking**: 
  - Boarding (0% progress)
  - In Air (40% progress)
  - Landing (80% progress)
  - Arrived (100% progress)
  - Delayed (paused animation)
- **Responsive Design**: Mobile-friendly interface optimized for all screen sizes
- **Professional UI**: Modern navy and blue color scheme inspired by SaaS platforms

### Admin Features
- **Secure Login**: Frontend authentication with password protection (Password: `Darey@105`)
- **Flight Management**:
  - Add custom flights with full details
  - Auto-generate tracking numbers
  - Update flight status in real-time
  - Delete flights with confirmation dialogs
- **Data Persistence**: All custom flights persist across browser sessions via localStorage
- **Status Control**: Dropdown selector for flight status updates

### Additional Pages
- **About Page**: Learn about the application
- **Help Page**: Comprehensive FAQ and user guide
- **Home Page**: Landing page with features showcase and CTA buttons

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Maps**: Leaflet 1.9.x with OpenStreetMap tiles
- **Styling**: CSS Grid & Flexbox with responsive design
- **State Management**: React Hooks (useState, useEffect)
- **Persistence**: Browser localStorage
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/Holuwadamilarey105/flighttracker.git
cd flighttracker
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── HomePage.jsx         # Landing page
│   ├── FlightSearch.jsx     # Search functionality
│   ├── FlightMap.jsx        # Leaflet map component
│   ├── FlightDetails.jsx    # Flight information display
│   ├── AdminPanel.jsx       # Admin flight management
│   ├── AdminLogin.jsx       # Admin authentication
│   ├── AboutPage.jsx        # About page
│   ├── HelpPage.jsx         # Help & FAQ page
│   └── *.css                # Component stylesheets
├── data/
│   └── flights.js           # Mock flight data
├── utils/
│   └── flightUtils.js       # Utility functions for calculations
├── App.jsx                  # Main app component
├── App.css                  # Global styles
└── main.jsx                 # Entry point
```

## 🎨 Color Scheme

Professional color palette:
- **Primary**: Deep Navy (#0F172A)
- **Secondary**: Slate Blue (#1E293B)
- **Accent**: Vibrant Blue (#3B82F6)
- **Backgrounds**: Subtle gradients with navy themes
- **Shadows**: Refined depth (0 10px 30px rgba(15, 23, 42, 0.15))

## 🔐 Admin Access

To access the admin panel:
1. Click the "Admin Login" button on the home page
2. Enter the password: `Darey@105`
3. Manage custom flights and track their status

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔧 Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with hot reload.

### Build
```bash
npm run build
```
Creates an optimized production build.

### Preview
```bash
npm run preview
```
Preview the production build locally.

### Lint
```bash
npm run lint
```
Run ESLint to check code quality.

## 🎯 Key Features Explanation

### Flight Progress Calculation
- Calculates elapsed time from departure
- Maps to fixed progress percentages based on status
- Updates in real-time

### Aircraft Animation
- Uses Haversine formula for accurate great-circle path interpolation
- Rotates aircraft icon toward next waypoint using bearing calculation
- Updates every 1 second for smooth movement

### Status Updates
- **Boarding**: Flight at gate (0%)
- **In Air**: Aircraft cruising (40%)
- **Landing**: Descent and approach (80%)
- **Arrived**: Landed (100%)
- **Delayed**: Animation paused

## 🚢 Deployment

### Deploy to Netlify

#### Option 1: Git Integration (Recommended)
1. Push code to GitHub
2. Visit [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select GitHub and your repository
5. Build command: `npm run build`
6. Publish directory: `dist`

#### Option 2: Netlify CLI
```bash
npm run build
netlify deploy --prod --dir=dist
```

#### Option 3: Drag & Drop
1. Build: `npm run build`
2. Drag `dist` folder to Netlify

## 🌐 Live Demo

Check out the live demo: [Flight Tracker on Netlify](#)
*(Update with your deployment URL)*

## 📈 Future Enhancements

- [ ] Real airline data integration
- [ ] Backend API integration
- [ ] Dark mode toggle
- [ ] Flight history and statistics
- [ ] Multiple language support
- [ ] Push notifications
- [ ] Seat maps
- [ ] Weather overlay
- [ ] Advanced filtering
- [ ] Export functionality (PDF, CSV)

## 📝 Mock Data

The application includes mock flight data from major airlines with realistic routes and multiple flight statuses for demonstration.

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository and submit pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Holuwadamilarey105**
- GitHub: [@Holuwadamilarey105](https://github.com/Holuwadamilarey105)
- Portfolio: [Your Portfolio Website](#)

## 📞 Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

---

Built with ❤️ using React and Leaflet | Last Updated: February 2, 2026
