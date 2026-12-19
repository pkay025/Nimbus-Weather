import { useCallback, useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';
import { fetchWeatherBundle, reverseGeocode } from '../api/weather';
import { loadJSON, saveJSON, STORAGE_KEYS } from '../utils/storage';
import { serializablePlace } from '../utils/place';

const LOCATION_TIMEOUT_MS = 15000;

async function getDevicePosition() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Location permission was denied. You can still search for any city.');
  }

  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), LOCATION_TIMEOUT_MS));
  const position =
    (await Promise.race([
      Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
      timeout,
    ])) ?? (await Location.getLastKnownPositionAsync());

  if (!position) throw new Error('Could not determine your location. Please try again.');
  return position.coords;
}

/**
 * Owns the weather for the selected place:
 * - restores the last result from storage instantly, then refreshes it
 * - keeps showing the previous data if a later request fails
 * - ignores out-of-order responses when the user switches places quickly
 */
export function useWeather() {
  const [place, setPlace] = useState(null);
  const [data, setData] = useState(null);
  const [booting, setBooting] = useState(true);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [isStale, setIsStale] = useState(false);

  const requestId = useRef(0);
  const lastAttempt = useRef(null);

  const load = useCallback(async (target, { silent = false } = {}) => {
    const id = ++requestId.current;
    lastAttempt.current = { type: 'place', target };
    setError(null);
    if (silent) setRefreshing(true);
    else setLoading(true);

    try {
      const bundle = await fetchWeatherBundle(target);
      if (id !== requestId.current) return false;

      const resolved = {
        ...serializablePlace({
          ...target,
          name: target.name || bundle.current.name,
          country: target.country || bundle.current.sys?.country,
        }),
        isCurrentLocation: !!target.isCurrentLocation,
      };
      setPlace(resolved);
      setData(bundle);
      setIsStale(false);
      saveJSON(STORAGE_KEYS.lastWeather, { place: resolved, data: bundle });
      return true;
    } catch (err) {
      if (id === requestId.current) setError(err.message || 'Something went wrong.');
      return false;
    } finally {
      if (id === requestId.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  const loadCurrentLocation = useCallback(async () => {
    const id = ++requestId.current;
    lastAttempt.current = { type: 'gps' };
    setError(null);
    setLoading(true);
    try {
      const { latitude: lat, longitude: lon } = await getDevicePosition();
      let geo = null;
      try {
        geo = await reverseGeocode(lat, lon);
      } catch {
        // Fall back to the name returned by the weather endpoint.
      }
      if (id !== requestId.current) return false;
      return load({ ...geo, lat, lon, isCurrentLocation: true });
    } catch (err) {
      if (id === requestId.current) {
        setError(err.message);
        setLoading(false);
      }
      return false;
    }
  }, [load]);

  const refresh = useCallback(() => {
    if (place) load(place, { silent: true });
  }, [place, load]);

  const retry = useCallback(() => {
    const attempt = lastAttempt.current;
    if (attempt?.type === 'gps') loadCurrentLocation();
    else if (attempt?.target) load(attempt.target);
  }, [load, loadCurrentLocation]);

  const dismissError = useCallback(() => setError(null), []);

  // Restore the last viewed place, show it immediately, then refresh in the background.
  useEffect(() => {
    let mounted = true;
    loadJSON(STORAGE_KEYS.lastWeather, null).then((cached) => {
      if (!mounted) return;
      if (cached?.place && cached?.data) {
        setPlace(cached.place);
        setData(cached.data);
        setIsStale(true);
        load(cached.place, { silent: true });
      }
      setBooting(false);
    });
    return () => {
      mounted = false;
    };
  }, [load]);

  return {
    place,
    data,
    booting,
    loading,
    refreshing,
    error,
    isStale,
    load,
    loadCurrentLocation,
    refresh,
    retry,
    dismissError,
  };
}
