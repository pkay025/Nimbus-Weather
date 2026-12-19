const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const pad = (n) => String(n).padStart(2, '0');

/**
 * A Date whose UTC fields represent wall-clock time at the location.
 * OpenWeather gives UTC timestamps plus the location's offset in seconds,
 * so this shows the city's local time regardless of the device timezone.
 */
export const cityDate = (unix, tzOffset = 0) => new Date((unix + tzOffset) * 1000);

export const cityDayKey = (unix, tzOffset) => {
  const d = cityDate(unix, tzOffset);
  return `${d.getUTCFullYear()}-${d.getUTCMonth()}-${d.getUTCDate()}`;
};

export function formatClock(unix, tzOffset) {
  const d = cityDate(unix, tzOffset);
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

export const formatWeekday = (unix, tzOffset) => DAYS[cityDate(unix, tzOffset).getUTCDay()];

export function formatLongDate(unix, tzOffset) {
  const d = cityDate(unix, tzOffset);
  return `${DAYS_LONG[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

// ---- Units -------------------------------------------------------------

export const convertTemp = (celsius, units) =>
  units === 'imperial' ? (celsius * 9) / 5 + 32 : celsius;

export const formatTemp = (celsius, units) => `${Math.round(convertTemp(celsius, units))}°`;

export const formatWind = (metersPerSec, units) =>
  units === 'imperial'
    ? `${Math.round(metersPerSec * 2.23694)} mph`
    : `${Math.round(metersPerSec * 3.6)} km/h`;

export const formatDistance = (meters, units) =>
  units === 'imperial'
    ? `${(meters / 1609.34).toFixed(1)} mi`
    : `${(meters / 1000).toFixed(1)} km`;

export const windDirection = (deg) =>
  ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8];

export const capitalize = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);

export function timeAgo(timestamp, now = Date.now()) {
  const mins = Math.round((now - timestamp) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  return `${Math.round(hours / 24)} d ago`;
}

// ---- Forecast shaping ---------------------------------------------------

/**
 * Collapse the 3-hourly /forecast list into one entry per local day.
 * The representative condition is the slot closest to early afternoon.
 */
export function buildDailyForecast(list, tzOffset) {
  const days = new Map();
  for (const item of list) {
    const key = cityDayKey(item.dt, tzOffset);
    if (!days.has(key)) {
      days.set(key, { key, dt: item.dt, min: Infinity, max: -Infinity, pop: 0, items: [] });
    }
    const day = days.get(key);
    day.min = Math.min(day.min, item.main.temp_min);
    day.max = Math.max(day.max, item.main.temp_max);
    day.pop = Math.max(day.pop, item.pop ?? 0);
    day.items.push(item);
  }

  const distanceFromMidday = (it) => Math.abs(cityDate(it.dt, tzOffset).getUTCHours() - 13);

  return [...days.values()].map(({ items, ...day }) => {
    const representative = items.reduce((best, it) =>
      distanceFromMidday(it) < distanceFromMidday(best) ? it : best
    );
    return { ...day, weather: representative.weather[0] };
  });
}

// ---- Air quality --------------------------------------------------------

const AQI_LEVELS = {
  1: { label: 'Good', color: '#4ade80', advice: 'Air quality is great. Enjoy the outdoors.' },
  2: { label: 'Fair', color: '#a3e635', advice: 'Air quality is acceptable for most people.' },
  3: { label: 'Moderate', color: '#facc15', advice: 'Sensitive groups should limit long outdoor exertion.' },
  4: { label: 'Poor', color: '#fb923c', advice: 'Reduce prolonged or heavy outdoor activity.' },
  5: { label: 'Very poor', color: '#f87171', advice: 'Avoid outdoor activity where possible.' },
};

export const aqiInfo = (aqi) => AQI_LEVELS[aqi] ?? { label: 'Unknown', color: '#cbd5e1', advice: '' };
