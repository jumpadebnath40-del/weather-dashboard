import React from 'react';

function Forecast({ forecast }) {
  if (!forecast) return null;

  const getDailyForecasts = () => {
    const daily = {};
    forecast.list.forEach(item => {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      if (!daily[date]) {
        daily[date] = item;
      }
    });
    return Object.values(daily).slice(0, 7);
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const dailyForecasts = getDailyForecasts();

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        7-Day Forecast
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {dailyForecasts.map((day, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-700 dark:to-slate-600 rounded-lg p-4 text-center hover:shadow-lg transition-shadow"
          >
            <div className="text-sm font-semibold text-gray-700 dark:text-white mb-2">
              {formatDate(day.dt)}
            </div>
            <img
              src={getWeatherIcon(day.weather[0].icon)}
              alt={day.weather[0].description}
              className="w-12 h-12 mx-auto mb-2"
            />
            <div className="text-sm text-gray-600 dark:text-gray-300 mb-2 capitalize">
              {day.weather[0].main}
            </div>
            <div className="font-semibold text-gray-800 dark:text-white">
              {Math.round(day.main.temp_max)}°
              <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                {Math.round(day.main.temp_min)}°
              </span>
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Rain: {Math.round(day.main.humidity)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
