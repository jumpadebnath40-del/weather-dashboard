const STORAGE_KEYS = {
  FAVORITES: 'weather_favorites',
  SEARCH_HISTORY: 'weather_search_history',
  THEME: 'weather_theme',
  LAST_LOCATION: 'weather_last_location'
};

export const storageService = {
  // Favorites
  getFavorites: () => {
    const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return data ? JSON.parse(data) : [];
  },

  addFavorite: (location) => {
    const favorites = storageService.getFavorites();
    const exists = favorites.some(fav => fav.city === location.city);
    if (!exists) {
      favorites.push(location);
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    }
    return favorites;
  },

  removeFavorite: (cityName) => {
    const favorites = storageService.getFavorites();
    const filtered = favorites.filter(fav => fav.city !== cityName);
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(filtered));
    return filtered;
  },

  isFavorite: (cityName) => {
    const favorites = storageService.getFavorites();
    return favorites.some(fav => fav.city === cityName);
  },

  // Search History
  getSearchHistory: () => {
    const data = localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
    return data ? JSON.parse(data) : [];
  },

  addToSearchHistory: (cityName) => {
    const history = storageService.getSearchHistory();
    const filtered = history.filter(city => city !== cityName);
    const updated = [cityName, ...filtered].slice(0, 10);
    localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(updated));
    return updated;
  },

  clearSearchHistory: () => {
    localStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
  },

  // Theme
  getTheme: () => {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  },

  setTheme: (theme) => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  // Last Location
  getLastLocation: () => {
    const data = localStorage.getItem(STORAGE_KEYS.LAST_LOCATION);
    return data ? JSON.parse(data) : null;
  },

  setLastLocation: (location) => {
    localStorage.setItem(STORAGE_KEYS.LAST_LOCATION, JSON.stringify(location));
  },

  // Clear All
  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }
};

export default storageService;
