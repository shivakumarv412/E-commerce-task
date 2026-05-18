import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'ecommerce-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const intialRender = useRef(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const favoriteIds = JSON.parse(stored) as number[];
        setFavorites(new Set(favoriteIds));
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage:', error);
    }
  }, []);

  useEffect(() => {
    try {
      if(!intialRender.current) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favorites)));
      } else{
        intialRender.current = false
      }
    } catch (error) {
      console.error('Failed to save favorites to localStorage:', error);
    }
  }, [favorites]);

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  };

  const isFavorite = (productId: number) => {
    return favorites.has(productId);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}

