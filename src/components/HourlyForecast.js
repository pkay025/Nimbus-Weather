import { ScrollView, StyleSheet, Text, View } from 'react-native';
import WeatherIcon from './WeatherIcon';
import { formatClock, formatTemp } from '../utils/format';
import { colors, shared, spacing } from '../theme';

const HOURS_TO_SHOW = 8; // 8 × 3h = next 24 hours

export default function HourlyForecast({ current, forecast, units }) {
  const tz = forecast.city.timezone;
  const slots = [
    { key: 'now', label: 'Now', temp: current.main.temp, weather: current.weather[0], pop: 0 },
    ...forecast.list.slice(0, HOURS_TO_SHOW).map((item) => ({
      key: String(item.dt),
      label: formatClock(item.dt, tz),
      temp: item.main.temp,
      weather: item.weather[0],
      pop: item.pop ?? 0,
    })),
  ];

  return (
    <View style={shared.card}>
      <Text style={shared.sectionTitle}>Next 24 hours</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {slots.map((slot) => (
          <View key={slot.key} style={styles.slot}>
            <Text style={styles.time}>{slot.label}</Text>
            <WeatherIcon weather={slot.weather} size={28} style={styles.icon} />
            <Text style={styles.pop}>{slot.pop >= 0.2 ? `${Math.round(slot.pop * 100)}%` : ' '}</Text>
            <Text style={styles.temp}>{formatTemp(slot.temp, units)}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: { alignItems: 'center', width: 60, marginRight: spacing.xs },
  time: { color: colors.textMuted, fontSize: 13 },
  icon: { marginVertical: spacing.sm },
  pop: { color: '#93c5fd', fontSize: 11, fontWeight: '600', minHeight: 14 },
  temp: { color: colors.text, fontSize: 17, fontWeight: '600', marginTop: 2 },
});
