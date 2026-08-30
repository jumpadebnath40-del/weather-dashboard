import React from 'react';
import { useFavorites } from '../hooks/useFavorites';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-900 dark:to-slate-800 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-800 dark:text-white">
          Favorite Cities
        </h1>
        {favorites.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center shadow-lg">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No favorite cities yet. Search for a city and add it to your favorites!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((city) => (
              <Link
                key={city.city}
                to={`/details/${city.city}`}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    {city.city}
                  </h3>
                  <FiArrowRight className="text-blue-500" />
                </div>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  {city.lat.toFixed(2)}°N, {city.lon.toFixed(2)}°E
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Favorites;
