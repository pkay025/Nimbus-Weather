# Nimbus Weather

A cross-platform weather app built with React Native and Expo. Search any city, or use your location, to see current conditions, forecasts and air quality.

## Features

- **City search** – search worldwide by name, with state and country shown so places with the same name are easy to tell apart
- **Current location** – weather for wherever you are (location permission is only requested when you tap it)
- **Current conditions** – temperature, feels-like, daily high/low and description
- **Hourly forecast** – the next 24 hours in 3-hour steps, with chance of rain
- **6-day forecast** – daily highs and lows on a shared temperature range bar
- **Air quality** – AQI rating with PM2.5, PM10, O₃ and NO₂ levels
- **Details** – wind speed, direction and gusts, humidity, pressure, visibility, cloud cover, sunrise and sunset (in the city's local time)
- **Favourites and recent searches** – saved on the device
- **°C / °F toggle** – switches instantly, with no reload
- **Weather-based backgrounds** – the background changes with the conditions and with day or night
- **Works with a poor connection** – shows the last loaded weather straight away, then refreshes it. Pull down to refresh at any time.

## Tech stack

- [Expo](https://expo.dev) SDK 58 · React Native 0.88 · React 19
- [OpenWeather API](https://openweathermap.org/api) (free tier): current weather, 5-day forecast, geocoding, air pollution
- `expo-location`, `expo-linear-gradient`, `@react-native-async-storage/async-storage`, `@expo/vector-icons`

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) **22.13 or newer**
- The [Expo Go](https://expo.dev/go) app on your phone, or an Android or iOS emulator
- A free [OpenWeather API key](https://home.openweathermap.org/api_keys) (new keys can take up to an hour to start working)

### Setup

```bash
git clone https://github.com/pkay025/WeatherBug.git
cd WeatherBug   # folder keeps the repository name
npm install
```

Copy the example environment file and add your API key:

```bash
cp .env.example .env
```

```env
EXPO_PUBLIC_OPENWEATHER_API_KEY=your_openweather_api_key
```

### Run

```bash
npx expo start
```

Then do one of the following:

- **Phone:** scan the QR code with Expo Go (your phone and computer must be on the same Wi-Fi network; if they can't connect, use `npx expo start --tunnel`)
- **Android emulator:** press `a`
- **iOS simulator (macOS only):** press `i`
- **Web:** press `w`

If you change `.env` or something behaves oddly, restart with a cleared cache: `npx expo start -c`.

## Project structure

```
├── App.js                   # Root: providers and the home screen
├── app.json                 # Expo configuration
└── src/
    ├── api/weather.js       # OpenWeather client (timeouts, error messages)
    ├── components/          # UI: search, forecasts, air quality, details, status views
    ├── context/             # Settings: units, favourites, recent searches (persisted)
    ├── hooks/
    │   ├── useWeather.js    # Loading, caching, refresh, current location
    │   └── useCitySearch.js # Debounced city search
    ├── screens/HomeScreen.js
    ├── utils/               # Formatting, place helpers, storage, weather visuals
    ├── config.js            # Reads environment variables
    └── theme.js             # Colours, spacing, shared styles
```

## Notes

- Variables prefixed with `EXPO_PUBLIC_` are built into the app bundle, so anyone with the app can extract the key. That's fine for development. For a public release, send requests through your own backend so the key stays private.
- `.env` is listed in `.gitignore`, so it isn't committed. Never commit real keys.

## Credits

Weather data provided by [OpenWeather](https://openweathermap.org).
