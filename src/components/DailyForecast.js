import { StyleSheet, Text, View } from 'react-native';
import WeatherIcon from './WeatherIcon';
import { formatTemp, formatWeekday } from '../utils/format';
import { colors, shared, spacing } from '../theme';

/** A min→max bar positioned on the week's overall temperature range. */
function RangeBar({ min, max, weekMin, weekMax }) {
  const span = Math.max(weekMax - weekMin, 1);
  const left = ((min - weekMin) / span) * 100;
  const width = Math.max(((max - min) / span) * 100, 6);
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { left: `${left}%`, width: `${width}%` }]} />
    </View>
  );
}

export default function DailyForecast({ days, tz, units }) {
  if (!days.length) return null;
  const weekMin = Math.min(...days.map((d) => d.min));
  const weekMax = Math.max(...days.map((d) => d.max));

  return (
    <View style={shared.card}>
      <Text style={shared.sectionTitle}>{days.length}-day forecast</Text>
      {days.map((day, i) => (
        <View key={day.key} style={[styles.row, i > 0 && styles.divider]}>
          <Text style={styles.day}>{i === 0 ? 'Today' : formatWeekday(day.dt, tz)}</Text>
          <View style={styles.iconCol}>
            <WeatherIcon weather={day.weather} size={24} />
            {day.pop >= 0.2 && <Text style={styles.pop}>{Math.round(day.pop * 100)}%</Text>}
          </View>
          <Text style={[styles.temp, styles.low]}>{formatTemp(day.min, units)}</Text>
          <RangeBar min={day.min} max={day.max} weekMin={weekMin} weekMax={weekMax} />
          <Text style={styles.temp}>{formatTemp(day.max, units)}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm + 2 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.cardBorder },
  day: { color: colors.text, fontSize: 16, fontWeight: '500', width: 58 },
  iconCol: { width: 44, alignItems: 'center' },
  pop: { color: '#93c5fd', fontSize: 10, fontWeight: '600' },
  temp: { color: colors.text, fontSize: 16, fontWeight: '600', width: 42, textAlign: 'right' },
  low: { color: colors.textMuted, marginRight: spacing.sm },
  track: {
    flex: 1,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(0,0,0,0.2)',
    overflow: 'hidden',
  },
  fill: { position: 'absolute', top: 0, bottom: 0, borderRadius: 3, backgroundColor: '#fcd34d' },
});
