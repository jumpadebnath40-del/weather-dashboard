import React, { useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { searchCity } from '../services/weatherApi';
import { storageService } from '../services/storageService';
import { useWeather } from '../hooks/useWeather';

function SearchBar() {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { fetchWeatherData } = useWeather();

  const handleSearch = async (e) => {
    const value = e.target.value;
    setInput(value);

    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const results = await searchCity(value);
      setSuggestions(results.slice(0, 5));
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCity = async (city) => {
    storageService.addToSearchHistory(city.name);
    setInput('');
    setSuggestions([]);
    await fetchWeatherData(city.lat, city.lon, city.name);
    navigate('/');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && suggestions.length > 0) {
      handleSelectCity(suggestions[0]);
    }
  };

  return (
    <div className="relative w-full max-w-xs">
      <div className="relative flex items-center">
        <input
          type="text"
          value={input}
          onChange={handleSearch}
          onKeyPress={handleKeyPress}
          placeholder="Search city..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {input && (
          <button
            onClick={() => {
              setInput('');
              setSuggestions([]);
            }}
            className="absolute right-3 text-gray-400 hover:text-gray-600"
          >
            <FiX />
          </button>
        )}
        <FiSearch className="absolute left-3 text-gray-400" />
      </div>

      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
          {suggestions.map((city, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectCity(city)}
              className="w-full text-left px-4 py-2 hover:bg-blue-100 dark:hover:bg-slate-700 border-b dark:border-gray-600 last:border-b-0"
            >
              <div className="font-semibold text-gray-800 dark:text-white">
                {city.name}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {city.state} {city.country}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
