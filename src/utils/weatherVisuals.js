/** Visual mapping of OpenWeather condition codes: https://openweathermap.org/weather-conditions */

export const isNightIcon = (weather) => !!weather?.icon?.endsWith('n');

export function weatherIconName(weather) {
  const id = weather?.id ?? 800;
  const night = isNightIcon(weather);
  if (id >= 200 && id < 300) return 'weather-lightning-rainy';
  if (id >= 300 && id < 400) return 'weather-rainy';
  if (id >= 500 && id < 600) return id >= 502 ? 'weather-pouring' : 'weather-rainy';
  if (id >= 600 && id < 700) return 'weather-snowy';
  if (id >= 700 && id < 800) return 'weather-fog';
  if (id === 800) return night ? 'weather-night' : 'weather-sunny';
  if (id === 801 || id === 802) return night ? 'weather-night-partly-cloudy' : 'weather-partly-cloudy';
  return 'weather-cloudy';
}

const GRADIENTS = {
  clearDay: ['#1d6fb8', '#4aa3df'],
  cloudsDay: ['#4b6584', '#7f97b2'],
  rainDay: ['#34495e', '#5d7a99'],
  stormDay: ['#2c3e50', '#4a5a6e'],
  snowDay: ['#5c7a99', '#8fa9c2'],
  fogDay: ['#5f6b7a', '#8a96a3'],
  clearNight: ['#0b1026', '#2b3a67'],
  cloudsNight: ['#141e30', '#2f4058'],
  rainNight: ['#10172a', '#283a55'],
  stormNight: ['#0f0c29', '#302b63'],
  default: ['#1f3b5c', '#3a6186'],
};

/** Background gradient for the current condition (white text stays readable on all). */
export function weatherGradient(weather) {
  if (!weather) return GRADIENTS.default;
  const id = weather.id;
  const night = isNightIcon(weather);
  if (id >= 200 && id < 300) return night ? GRADIENTS.stormNight : GRADIENTS.stormDay;
  if (id >= 300 && id < 600) return night ? GRADIENTS.rainNight : GRADIENTS.rainDay;
  if (id >= 600 && id < 700) return night ? GRADIENTS.cloudsNight : GRADIENTS.snowDay;
  if (id >= 700 && id < 800) return night ? GRADIENTS.cloudsNight : GRADIENTS.fogDay;
  if (id === 800) return night ? GRADIENTS.clearNight : GRADIENTS.clearDay;
  return night ? GRADIENTS.cloudsNight : GRADIENTS.cloudsDay;
}
