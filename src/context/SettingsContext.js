import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loadJSON, saveJSON, STORAGE_KEYS } from '../utils/storage';
import { samePlace, serializablePlace } from '../utils/place';

const MAX_FAVORITES = 10;
const MAX_RECENTS = 6;

const DEFAULT_SETTINGS = { units: 'metric', favorites: [], recents: [] };

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    loadJSON(STORAGE_KEYS.settings, DEFAULT_SETTINGS).then((stored) => {
      setSettings({ ...DEFAULT_SETTINGS, ...stored });
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (hydrated) saveJSON(STORAGE_KEYS.settings, settings);
  }, [settings, hydrated]);

  const toggleUnits = useCallback(() => {
    setSettings((s) => ({ ...s, units: s.units === 'metric' ? 'imperial' : 'metric' }));
  }, []);

  const toggleFavorite = useCallback((place) => {
    setSettings((s) => {
      const exists = s.favorites.some((f) => samePlace(f, place));
      const favorites = exists
        ? s.favorites.filter((f) => !samePlace(f, place))
        : [...s.favorites, serializablePlace(place)].slice(-MAX_FAVORITES);
      return { ...s, favorites };
    });
  }, []);

  const addRecent = useCallback((place) => {
    setSettings((s) => ({
      ...s,
      recents: [serializablePlace(place), ...s.recents.filter((r) => !samePlace(r, place))].slice(
        0,
        MAX_RECENTS
      ),
    }));
  }, []);

  const clearRecents = useCallback(() => setSettings((s) => ({ ...s, recents: [] })), []);

  const value = useMemo(
    () => ({
      ...settings,
      hydrated,
      isFavorite: (place) => settings.favorites.some((f) => samePlace(f, place)),
      toggleUnits,
      toggleFavorite,
      addRecent,
      clearRecents,
    }),
    [settings, hydrated, toggleUnits, toggleFavorite, addRecent, clearRecents]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
}
