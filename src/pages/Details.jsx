import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useWeather } from '../hooks/useWeather';
import { searchCity } from '../services/weatherApi';
import CurrentWeather from '../components/CurrentWeather';
import Forecast from '../components/Forecast';

function Details() {
  const { city } = useParams();
  const { currentWeather, forecast, loading, error, fetchWeatherData } = useWeather();

  useEffect(() => {
    const loadCityWeather = async () => {
      try {
        const results = await searchCity(city);
        if (results.length > 0) {
          const location = results[0];
          await fetchWeatherData(location.lat, location.lon, location.name);
        }
      } catch (err) {
        console.error('Error loading city weather:', err);
      }
    };

    loadCityWeather();
  }, [city, fetchWeatherData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-600">
        <p>Error loading details: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-900 dark:to-slate-800 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <CurrentWeather weather={currentWeather} />
        <div className="mt-6">
          <Forecast forecast={forecast} />
        </div>
      </div>
    </div>
  );
}

export default Details;
