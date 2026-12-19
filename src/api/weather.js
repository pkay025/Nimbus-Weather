import { API_BASE_URL, OPENWEATHER_API_KEY, REQUEST_TIMEOUT_MS } from '../config';
import { toPlace, placeKey } from '../utils/place';

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function buildUrl(path, params) {
  const query = Object.entries({ ...params, appid: OPENWEATHER_API_KEY })
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
  return `${API_BASE_URL}${path}?${query}`;
}

function messageForStatus(status) {
  switch (status) {
    case 401:
      return 'The weather API key is invalid or not yet active.';
    case 404:
      return 'Location not found.';
    case 429:
      return 'Too many requests. Please try again in a moment.';
    default:
      return status >= 500
        ? 'The weather service is unavailable. Please try again later.'
        : `Unexpected response from the weather service (${status}).`;
  }
}

async function request(path, params) {
  if (!OPENWEATHER_API_KEY) {
    throw new ApiError(
      'Missing API key. Set EXPO_PUBLIC_OPENWEATHER_API_KEY in your .env file and restart Expo.'
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(buildUrl(path, params), { signal: controller.signal });
  } catch (err) {
    throw new ApiError(
      err?.name === 'AbortError'
        ? 'The request timed out. Check your connection and try again.'
        : 'No internet connection. Check your network and try again.'
    );
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) throw new ApiError(messageForStatus(response.status), response.status);
  return response.json();
}

/** Search cities by name. Returns de-duplicated places with coordinates. */
export async function searchCities(query) {
  const data = await request('/geo/1.0/direct', { q: query, limit: 8 });
  const seen = new Set();
  return data.map(toPlace).filter((place) => {
    const key = `${place.name}|${place.state}|${place.country}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Resolve coordinates to a named place (or null). */
export async function reverseGeocode(lat, lon) {
  const data = await request('/geo/1.0/reverse', { lat, lon, limit: 1 });
  return data.length ? toPlace(data[0]) : null;
}

/**
 * Fetch everything the home screen needs in parallel.
 * Data is always requested in metric; unit conversion happens on the client
 * so switching °C/°F never needs a network round-trip.
 */
export async function fetchWeatherBundle({ lat, lon }) {
  const coords = { lat, lon };
  const [current, forecast, air] = await Promise.all([
    request('/data/2.5/weather', { ...coords, units: 'metric' }),
    request('/data/2.5/forecast', { ...coords, units: 'metric' }),
    // Air quality is a nice-to-have: never fail the whole screen because of it.
    request('/data/2.5/air_pollution', coords).catch(() => null),
  ]);
  return { key: placeKey(coords), current, forecast, air, fetchedAt: Date.now() };
}
