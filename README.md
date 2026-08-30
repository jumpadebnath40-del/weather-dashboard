# Weather Dashboard 🌤️

A modern, real-time weather dashboard that fetches data from OpenWeatherMap API with beautiful UI, current conditions, 7-day forecast, and interactive features.

## Features

✨ **Current Weather**
- Real-time temperature, humidity, wind speed
- Weather conditions with icons
- "Feels like" temperature
- Atmospheric pressure and visibility

📅 **7-Day Forecast**
- Daily weather predictions
- High/Low temperatures
- Precipitation probability
- Wind speed forecasts

🔍 **Search & Location**
- Search by city name
- Geolocation support
- Recently searched cities
- Save favorite locations

🎨 **User Interface**
- Responsive design (mobile, tablet, desktop)
- Dark/Light theme toggle
- Smooth animations
- Weather-based background themes

📱 **Additional Features**
- Air quality index (AQI)
- UV index
- Sunrise/Sunset times
- Last updated timestamp
- Hourly forecast (Next 24 hours)
- Severe weather alerts

## Tech Stack

### Frontend
- **React.js** - UI library
- **Tailwind CSS** - Styling
- **Axios** - API requests
- **React Router** - Navigation
- **Recharts** - Data visualization
- **React Icons** - Weather icons
- **Local Storage** - Data persistence

### APIs
- **OpenWeatherMap API** - Weather data
- **Geolocation API** - User location
- **IP Geolocation API** - Default location

## Installation

### Prerequisites
- Node.js (v14+)
- npm or yarn
- OpenWeatherMap API key (free tier available)

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/jumpadebnath40-del/weather-dashboard.git
cd weather-dashboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Get API Key**
- Sign up at [OpenWeatherMap](https://openweathermap.org/api)
- Create a free account
- Get your API key from the dashboard

4. **Configure environment**
```bash
cp .env.example .env.local
```

Add your API key to `.env.local`:
```env
REACT_APP_OPENWEATHER_API_KEY=your_api_key_here
REACT_APP_OPENWEATHER_URL=https://api.openweathermap.org
```

5. **Run the application**
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Search Weather
1. Click the search bar
2. Enter city name
3. Press Enter or click search button
4. View weather data for the selected city

### Add to Favorites
1. Click the star icon
2. City will be saved to favorites
3. Access favorites from the sidebar

### Toggle Theme
- Click the theme toggle button (sun/moon icon)
- Preference is saved in local storage

### View Detailed Forecast
- Click on any day in the 7-day forecast
- See hourly breakdown and detailed information

## File Structure

```
weather-dashboard/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CurrentWeather.jsx
│   │   ├── Forecast.jsx
│   │   ├── HourlyForecast.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── WeatherAlert.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Details.jsx
│   │   └── Favorites.jsx
│   ├── services/
│   │   ├── weatherApi.js
│   │   ├── geolocationService.js
│   │   └── storageService.js
│   ├── hooks/
│   │   ├── useWeather.js
│   │   ├── useTheme.js
│   │   └── useFavorites.js
│   ├── context/
│   │   ├── WeatherContext.jsx
│   │   └── ThemeContext.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints Used

### OpenWeatherMap
- `GET /data/2.5/weather` - Current weather
- `GET /data/2.5/forecast` - 5-day forecast (3-hour steps)
- `GET /data/2.5/air_pollution` - Air quality data
- `GET /data/2.5/uvi` - UV index
- `GET /geo/1.0/direct` - Geocoding
- `GET /geo/1.0/reverse` - Reverse geocoding

## Local Storage

The app stores the following data in browser local storage:

```javascript
{
  favorites: [
    { city: 'London', lat: 51.5074, lon: -0.1278 },
    { city: 'New York', lat: 40.7128, lon: -74.0060 }
  ],
  searchHistory: ['London', 'Paris', 'Tokyo'],
  theme: 'dark', // 'dark' or 'light'
  lastLocation: { city: 'London', timestamp: 1234567890 }
}
```

## Configuration

### Environment Variables

```env
# API Configuration
REACT_APP_OPENWEATHER_API_KEY=your_api_key
REACT_APP_OPENWEATHER_URL=https://api.openweathermap.org

# App Settings
REACT_APP_UNITS=metric # or imperial
REACT_APP_UPDATE_INTERVAL=600000 # milliseconds
```

## Features Demo

### Current Weather Display
- Temperature (°C or °F)
- Weather condition with icon
- Wind speed and direction
- Humidity and dew point
- Atmospheric pressure
- Visibility distance
- Sunrise and sunset times

### Forecast View
- 5-day forecast grid
- Daily high/low temperatures
- Precipitation probability
- Wind speed
- Weather icons

### Advanced Features
- Air Quality Index (AQI) with color coding
- UV Index with health recommendations
- Weather alerts and warnings
- Severe weather notifications
- Seasonal weather patterns

## Performance

- Lazy loading of forecast data
- Memoized components to prevent re-renders
- Cached API responses
- Optimized images and icons
- Progressive Web App (PWA) ready

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### API Key not working
- Verify key is correct in `.env.local`
- Check OpenWeatherMap API status
- Ensure free tier limits haven't been exceeded

### Geolocation not working
- Enable location permission in browser
- Check HTTPS (required for geolocation)
- Use fallback IP geolocation

### Data not updating
- Check network connection
- Verify API response in browser DevTools
- Clear browser cache

## Future Enhancements

- [ ] Weather maps with radar
- [ ] Air quality maps
- [ ] Climate history charts
- [ ] Weather notifications/alerts
- [ ] Multi-language support
- [ ] Offline mode with service workers
- [ ] Weather timeline
- [ ] Weather comparison tool
- [ ] Social sharing features
- [ ] Integration with calendar for planning

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - Free to use and modify

## Support

For issues and questions, please create an issue on GitHub.

---

**Built with ❤️ for weather enthusiasts**