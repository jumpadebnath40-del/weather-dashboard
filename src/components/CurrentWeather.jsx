import React from 'react';
import { FiWind, FiDroplets, FiEye, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { BsSunrise, BsSunset } from 'react-icons/bs';

function CurrentWeather({ weather }) {
  if (!weather) return null;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  };

  return (
    <div className="bg-gradient-to-br from-blue-400 to-blue-600 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 text-white shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Temperature Section */}
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl font-bold mb-2">
              {Math.round(weather.main.temp)}°
            </div>
            <div className="text-2xl mb-4 capitalize">
              {weather.weather[0].description}
            </div>
            <img
              src={getWeatherIcon(weather.weather[0].icon)}
              alt={weather.weather[0].description}
              className="w-32 h-32 mx-auto"
            />
          </div>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <FiDroplets className="text-xl" />
              <span className="text-sm opacity-80">Humidity</span>
            </div>
            <div className="text-2xl font-semibold">
              {weather.main.humidity}%
            </div>
          </div>

          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <FiWind className="text-xl" />
              <span className="text-sm opacity-80">Wind Speed</span>
            </div>
            <div className="text-2xl font-semibold">
              {weather.wind.speed} m/s
            </div>
          </div>

          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <FiEye className="text-xl" />
              <span className="text-sm opacity-80">Visibility</span>
            </div>
            <div className="text-2xl font-semibold">
              {(weather.visibility / 1000).toFixed(1)} km
            </div>
          </div>

          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm opacity-80">Pressure</span>
            </div>
            <div className="text-2xl font-semibold">
              {weather.main.pressure} hPa
            </div>
          </div>

          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <BsSunrise className="text-xl" />
              <span className="text-sm opacity-80">Sunrise</span>
            </div>
            <div className="text-lg font-semibold">
              {formatTime(weather.sys.sunrise)}
            </div>
          </div>

          <div className="bg-white/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <BsSunset className="text-xl" />
              <span className="text-sm opacity-80">Sunset</span>
            </div>
            <div className="text-lg font-semibold">
              {formatTime(weather.sys.sunset)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
