import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import { FiStar, FiTrash2 } from 'react-icons/fi';

function Sidebar() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <aside className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-lg">
      <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
        <FiStar className="text-yellow-500" />
        Favorite Cities
      </h3>
      {favorites.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          No favorites yet. Click the star icon to add cities.
        </p>
      ) : (
        <div className="space-y-2">
          {favorites.map((city) => (
            <div
              key={city.city}
              className="flex items-center justify-between p-3 bg-blue-50 dark:bg-slate-700 rounded-lg hover:bg-blue-100 dark:hover:bg-slate-600 transition-colors"
            >
              <Link
                to={`/details/${city.city}`}
                className="flex-1 text-gray-800 dark:text-white hover:text-blue-600"
              >
                {city.city}
              </Link>
              <button
                onClick={() => removeFavorite(city.city)}
                className="text-red-500 hover:text-red-700 p-1"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
