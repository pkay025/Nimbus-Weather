/** Normalise an OpenWeather geocoding result into a compact place object. */
export function toPlace(raw) {
  return {
    name: raw.local_names?.en || raw.name,
    state: raw.state || null,
    country: raw.country || null,
    lat: raw.lat,
    lon: raw.lon,
  };
}

/** Stable identity for a location (~1 km precision). */
export function placeKey({ lat, lon }) {
  return `${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`;
}

export function samePlace(a, b) {
  return !!a && !!b && placeKey(a) === placeKey(b);
}

/** "Greater Accra, GH" style subtitle. */
export function placeSubtitle(place) {
  return [place?.state, place?.country].filter(Boolean).join(', ');
}

/** Strip a place down to what is worth persisting. */
export function serializablePlace(place) {
  const { name, state, country, lat, lon } = place;
  return { name, state: state || null, country: country || null, lat, lon };
}
