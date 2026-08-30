import React, { createContext, useState, useCallback } from 'react';
import { getCurrentWeather, getForecast, getAirQuality } from '../services/weatherApi';

export const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);

  const fetchWeatherData = useCallback(async (lat, lon, cityName = '') => {
    setLoading(true);
    setError(null);
    try {
      const [weather, forecastData, airQualityData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
        getAirQuality(lat, lon)
      ]);

      setCurrentWeather(weather);
      setForecast(forecastData);
      setAirQuality(airQualityData);
      setLocation({ lat, lon, city: cityName || weather.name });
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <WeatherContext.Provider
      value={{
        currentWeather,
        forecast,
        airQuality,
        loading,
        error,
        location,
        fetchWeatherData
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};
