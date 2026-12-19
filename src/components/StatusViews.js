import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing } from '../theme';

function Button({ icon, label, onPress, primary }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btn, primary && styles.btnPrimary, pressed && { opacity: 0.8 }]}
      accessibilityRole="button"
    >
      <MaterialCommunityIcons name={icon} size={18} color={primary ? '#1f2937' : colors.text} />
      <Text style={[styles.btnText, primary && styles.btnTextPrimary]}>{label}</Text>
    </Pressable>
  );
}

export function LoadingView({ message = 'Loading weather…' }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.text} />
      <Text style={styles.body}>{message}</Text>
    </View>
  );
}

export function ErrorView({ message, onRetry, onSearch }) {
  return (
    <View style={styles.center}>
      <MaterialCommunityIcons name="cloud-alert" size={64} color={colors.text} />
      <Text style={styles.title}>Couldn’t load the weather</Text>
      <Text style={styles.body}>{message}</Text>
      <View style={styles.actions}>
        <Button icon="refresh" label="Try again" onPress={onRetry} primary />
        <Button icon="magnify" label="Search" onPress={onSearch} />
      </View>
    </View>
  );
}

export function WelcomeView({ onUseLocation, onSearch }) {
  return (
    <View style={styles.center}>
      <MaterialCommunityIcons name="weather-partly-cloudy" size={84} color={colors.text} />
      <Text style={styles.title}>Welcome to Nimbus Weather</Text>
      <Text style={styles.body}>
        Get the current conditions, hourly and 5-day forecasts, and air quality for anywhere in
        the world.
      </Text>
      <View style={styles.actions}>
        <Button icon="crosshairs-gps" label="Use my location" onPress={onUseLocation} primary />
        <Button icon="magnify" label="Search a city" onPress={onSearch} />
      </View>
    </View>
  );
}

export function Banner({ message, onDismiss }) {
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <MaterialCommunityIcons name="alert-circle-outline" size={18} color={colors.text} />
      <Text style={styles.bannerText}>{message}</Text>
      <Pressable onPress={onDismiss} hitSlop={10} accessibilityLabel="Dismiss">
        <MaterialCommunityIcons name="close" size={18} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: 60,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '600',
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  body: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  actions: { marginTop: spacing.xl, gap: spacing.md, alignSelf: 'stretch' },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: colors.input,
  },
  btnPrimary: { backgroundColor: colors.text },
  btnText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  btnTextPrimary: { color: '#1f2937' },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(220,38,38,0.55)',
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  bannerText: { color: colors.text, flex: 1, fontSize: 14 },
});
