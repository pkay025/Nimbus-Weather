import { Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { placeKey, samePlace } from '../utils/place';
import { colors, spacing } from '../theme';

export default function FavoritesBar({ favorites, activePlace, onSelect, onRemove }) {
  if (!favorites.length) return null;

  const confirmRemove = (place) =>
    Alert.alert('Remove favourite', `Remove ${place.name} from favourites?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => onRemove(place) },
    ]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {favorites.map((place) => {
        const active = samePlace(place, activePlace);
        return (
          <Pressable
            key={placeKey(place)}
            onPress={() => onSelect(place)}
            onLongPress={() => confirmRemove(place)}
            style={[styles.chip, active && styles.chipActive]}
            accessibilityRole="button"
            accessibilityHint="Long press to remove from favourites"
          >
            <MaterialCommunityIcons
              name="star"
              size={14}
              color={active ? '#1f2937' : colors.accent}
            />
            <Text style={[styles.label, active && styles.labelActive]} numberOfLines={1}>
              {place.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm, paddingBottom: spacing.md },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: spacing.md,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.cardBorder,
  },
  chipActive: { backgroundColor: colors.text },
  label: { color: colors.text, fontWeight: '500', maxWidth: 140 },
  labelActive: { color: '#1f2937' },
});
