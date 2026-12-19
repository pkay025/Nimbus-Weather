import { useEffect, useState } from 'react';
import { searchCities } from '../api/weather';

const MIN_QUERY_LENGTH = 2;

/** Debounced city search. Stale responses are discarded when the query changes. */
export function useCitySearch(query, delay = 400) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const q = query.trim();
    if (q.length < MIN_QUERY_LENGTH) {
      setResults([]);
      setLoading(false);
      setError(null);
      return undefined;
    }

    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const places = await searchCities(q);
        if (!cancelled) {
          setResults(places);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setResults([]);
          setError(err.message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, delay);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, delay]);

  return { results, loading, error, tooShort: query.trim().length < MIN_QUERY_LENGTH };
}
