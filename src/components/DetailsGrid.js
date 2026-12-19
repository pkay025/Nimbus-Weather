import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { formatClock, formatDistance, formatTemp, formatWind, windDirection } from '../utils/format';
import { colors, spacing } from '../theme';

function Tile({ icon, label, value, note }) {
  return (
    <View style={styles.tile} accessible accessibilityLabel={`${label}: ${value}. ${note ?? ''}`}>
      <View style={styles.tileHeader}>
        <MaterialCommunityIcons name={icon} size={16} color={colors.textMuted} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      {!!note && <Text style={styles.note}>{note}</Text>}
    </View>
  );
}

function feelsLikeNote(actual, feels) {
  const diff = feels - actual;
  if (diff <= -2) return 'Wind makes it feel colder';
  if (diff >= 2) return 'Humidity makes it feel warmer';
  return 'Similar to the actual temperature';
}

export default function DetailsGrid({ current, units }) {
  const { main, wind, sys, visibility, clouds, timezone } = current;

  const tiles = [
    {
      icon: 'thermometer',
      label: 'Feels like',
      value: formatTemp(main.feels_like, units),
      note: feelsLikeNote(main.temp, main.feels_like),
    },
    { icon: 'water-percent', label: 'Humidity', value: `${main.humidity}%` },
    {
      icon: 'weather-windy',
      label: 'Wind',
      value: formatWind(wind.speed, units),
      note: [
        wind.deg != null && `From ${windDirection(wind.deg)}`,
        wind.gust && `gusts ${formatWind(wind.gust, units)}`,
      ]
        .filter(Boolean)
        .join(', '),
    },
    { icon: 'gauge', label: 'Pressure', value: `${main.pressure} hPa` },
    {
      icon: 'eye-outline',
      label: 'Visibility',
      value: visibility != null ? formatDistance(visibility, units) : '—',
    },
    { icon: 'cloud-outline', label: 'Cloud cover', value: `${clouds?.all ?? 0}%` },
    { icon: 'weather-sunset-up', label: 'Sunrise', value: formatClock(sys.sunrise, timezone) },
    { icon: 'weather-sunset-down', label: 'Sunset', value: formatClock(sys.sunset, timezone) },
  ];

  return (
    <View style={styles.grid}>
      {tiles.map((t) => (
        <Tile key={t.label} {...t} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  tile: {
    width: '48.5%',
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 20,
    padding: spacing.md + 2,
    marginBottom: spacing.md,
    minHeight: 104,
  },
  tileHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  value: { color: colors.text, fontSize: 24, fontWeight: '500', marginTop: spacing.sm },
  note: { color: colors.textMuted, fontSize: 12, marginTop: spacing.xs },
});
