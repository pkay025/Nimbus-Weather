import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { placeKey, placeSubtitle } from '../utils/place';
import { colors, shared, spacing } from '../theme';

function PlaceRow({ place, icon, onPress }) {
  return (
    <Pressable
      onPress={() => onPress(place)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${placeSubtitle(place)}`}
    >
      <MaterialCommunityIcons name={icon} size={20} color={colors.textMuted} />
      <View style={styles.rowText}>
        <Text style={styles.name} numberOfLines={1}>
          {place.name}
        </Text>
        {!!placeSubtitle(place) && (
          <Text style={styles.sub} numberOfLines={1}>
            {placeSubtitle(place)}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

export default function SearchResults({
  query,
  results,
  loading,
  error,
  tooShort,
  recents,
  onSelect,
  onUseLocation,
  onClearRecents,
}) {
  const showRecents = tooShort;
  const data = showRecents ? recents : results;

  const header = (
    <View>
      <Pressable
        onPress={onUseLocation}
        style={({ pressed }) => [styles.row, styles.locationRow, pressed && styles.pressed]}
        accessibilityRole="button"
      >
        <MaterialCommunityIcons name="crosshairs-gps" size={20} color={colors.accent} />
        <Text style={[styles.name, { color: colors.accent }]}>Use my current location</Text>
      </Pressable>

      {showRecents && recents.length > 0 && (
        <View style={styles.headerRow}>
          <Text style={shared.sectionTitle}>Recent searches</Text>
          <Pressable onPress={onClearRecents} hitSlop={8} accessibilityRole="button">
            <Text style={styles.clear}>Clear</Text>
          </Pressable>
        </View>
      )}
      {!showRecents && loading && (
        <ActivityIndicator color={colors.text} style={{ marginVertical: spacing.lg }} />
      )}
    </View>
  );

  let empty = null;
  if (!showRecents && !loading) {
    empty = (
      <Text style={styles.message}>
        {error ? error : `No places found for “${query.trim()}”.`}
      </Text>
    );
  } else if (showRecents) {
    empty = <Text style={styles.message}>Type at least 2 letters to search.</Text>;
  }

  return (
    <FlatList
      data={loading && !showRecents ? [] : data}
      keyExtractor={(item) => placeKey(item)}
      renderItem={({ item }) => (
        <PlaceRow
          place={item}
          icon={showRecents ? 'history' : 'map-marker-outline'}
          onPress={onSelect}
        />
      )}
      ListHeaderComponent={header}
      ListEmptyComponent={empty}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: 12,
  },
  locationRow: { marginBottom: spacing.sm },
  pressed: { backgroundColor: 'rgba(255,255,255,0.12)' },
  rowText: { flex: 1 },
  name: { color: colors.text, fontSize: 16, fontWeight: '500' },
  sub: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  clear: { color: colors.textMuted, fontSize: 13 },
  message: {
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
});
