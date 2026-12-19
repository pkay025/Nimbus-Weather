// Values prefixed with EXPO_PUBLIC_ are read from .env at build time.
// Note: they are embedded in the app bundle, so never put true secrets here.
export const OPENWEATHER_API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;

export const API_BASE_URL = 'https://api.openweathermap.org';
export const REQUEST_TIMEOUT_MS = 12000;
