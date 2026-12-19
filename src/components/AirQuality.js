import { StyleSheet, Text, View } from 'react-native';
import { aqiInfo } from '../utils/format';
import { colors, shared, spacing } from '../theme';

const POLLUTANTS = [
  ['pm2_5', 'PM2.5'],
  ['pm10', 'PM10'],
  ['o3', 'O₃'],
  ['no2', 'NO₂'],
];

export default function AirQuality({ air }) {
  const entry = air?.list?.[0];
  if (!entry) return null;

  const { aqi } = entry.main;
  const info = aqiInfo(aqi);

  return (
    <View style={shared.card}>
      <Text style={shared.sectionTitle}>Air quality</Text>
      <View style={styles.header}>
        <Text style={styles.value}>{aqi}</Text>
        <View style={styles.headerText}>
          <Text style={[styles.label, { color: info.color }]}>{info.label}</Text>
          <Text style={styles.advice}>{info.advice}</Text>
        </View>
      </View>

      <View style={styles.scale}>
        {[1, 2, 3, 4, 5].map((level) => (
          <View
            key={level}
            style={[
              styles.segment,
              { backgroundColor: aqiInfo(level).color, opacity: level === aqi ? 1 : 0.3 },
            ]}
          />
        ))}
      </View>

      <View style={styles.pollutants}>
        {POLLUTANTS.map(([key, label]) => (
          <View key={key} style={styles.pollutant}>
            <Text style={styles.pLabel}>{label}</Text>
            <Text style={styles.pValue}>{Math.round(entry.components[key] ?? 0)}</Text>
            <Text style={styles.pUnit}>µg/m³</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  value: { color: colors.text, fontSize: 40, fontWeight: '300' },
  headerText: { flex: 1 },
  label: { fontSize: 18, fontWeight: '700' },
  advice: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
  scale: { flexDirection: 'row', gap: 4, marginVertical: spacing.md },
  segment: { flex: 1, height: 6, borderRadius: 3 },
  pollutants: { flexDirection: 'row', justifyContent: 'space-between' },
  pollutant: { alignItems: 'center', flex: 1 },
  pLabel: { color: colors.textMuted, fontSize: 12 },
  pValue: { color: colors.text, fontSize: 17, fontWeight: '600', marginTop: 2 },
  pUnit: { color: colors.textFaint, fontSize: 10 },
});
