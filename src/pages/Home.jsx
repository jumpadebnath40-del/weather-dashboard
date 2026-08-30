import React, { useEffect } from 'react';
import { useWeather } from '../hooks/useWeather';
import { getLocationByIP } from '../services/geolocationService';
import CurrentWeather from '../components/CurrentWeather';
import Forecast from '../components/Forecast';
import Sidebar from '../components/Sidebar';

function Home() {
  const { currentWeather, forecast, loading, error, fetchWeatherData } = useWeather();

  useEffect(() => {
    const getInitialLocation = async () => {
      try {
        const location = await getLocationByIP();
        await fetchWeatherData(location.lat, location.lon, location.city);
      } catch (err) {
        console.error('Error getting location:', err);
      }
    };

    if (!currentWeather) {
      getInitialLocation();
    }
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center text-red-600 dark:text-red-400">
          <p className="text-xl font-semibold">Error loading weather data</p>
          <p className="text-sm mt-2">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-900 dark:to-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <CurrentWeather weather={currentWeather} />
            <div className="mt-6">
              <Forecast forecast={forecast} />
            </div>
          </div>
          <div>
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
