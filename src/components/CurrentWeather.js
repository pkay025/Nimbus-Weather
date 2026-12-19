import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import WeatherIcon from './WeatherIcon';
import { capitalize, formatLongDate, formatClock, formatTemp } from '../utils/format';
import { placeSubtitle } from '../utils/place';
import { colors, spacing } from '../theme';

export default function CurrentWeather({ place, current, today, units, isFavorite, onToggleFavorite }) {
  const condition = current.weather[0];
  const tz = current.timezone;
  const high = Math.max(today?.max ?? -Infinity, current.main.temp_max);
  const low = Math.min(today?.min ?? Infinity, current.main.temp_min);

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        {place.isCurrentLocation && (
          <MaterialCommunityIcons name="navigation-variant" size={18} color={colors.text} />
        )}
        <Text style={styles.city} numberOfLines={1} accessibilityRole="header">
          {place.name}
        </Text>
        <Pressable
          onPress={onToggleFavorite}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
        >
          <MaterialCommunityIcons
            name={isFavorite ? 'star' : 'star-outline'}
            size={24}
            color={isFavorite ? colors.accent : colors.text}
          />
        </Pressable>
      </View>
      <Text style={styles.subtitle}>
        {[placeSubtitle(place), `${formatLongDate(current.dt, tz)} · ${formatClock(Math.floor(Date.now() / 1000), tz)} local`]
          .filter(Boolean)
          .join('  ·  ')}
      </Text>

      <View style={styles.tempRow}>
        <WeatherIcon weather={condition} size={88} />
        <Text
          style={styles.temp}
          accessibilityLabel={`${Math.round(current.main.temp)} degrees`}
        >
          {formatTemp(current.main.temp, units)}
        </Text>
      </View>

      <Text style={styles.description}>{capitalize(condition.description)}</Text>
      <Text style={styles.meta}>
        H: {formatTemp(high, units)}   L: {formatTemp(low, units)}   ·   Feels like{' '}
        {formatTemp(current.main.feels_like, units)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: spacing.lg },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, maxWidth: '100%' },
  city: { color: colors.text, fontSize: 30, fontWeight: '600', flexShrink: 1 },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  tempRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.md },
  temp: { color: colors.text, fontSize: 92, fontWeight: '200', marginLeft: spacing.sm },
  description: { color: colors.text, fontSize: 20, fontWeight: '500' },
  meta: { color: colors.textMuted, fontSize: 15, marginTop: spacing.sm },
});
