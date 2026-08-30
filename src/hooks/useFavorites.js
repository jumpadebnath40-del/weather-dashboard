import { useState, useCallback } from 'react';
import { storageService } from '../services/storageService';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(storageService.getFavorites());

  const addFavorite = useCallback((location) => {
    const updated = storageService.addFavorite(location);
    setFavorites(updated);
  }, []);

  const removeFavorite = useCallback((cityName) => {
    const updated = storageService.removeFavorite(cityName);
    setFavorites(updated);
  }, []);

  const isFavorite = useCallback((cityName) => {
    return storageService.isFavorite(cityName);
  }, []);

  return { favorites, addFavorite, removeFavorite, isFavorite };
};

export default useFavorites;
