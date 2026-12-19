import { forwardRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing } from '../theme';

const SearchBar = forwardRef(function SearchBar(
  { value, onChangeText, onFocus, active, onCancel, units, onToggleUnits },
  ref
) {
  return (
    <View style={styles.row}>
      <View style={styles.inputWrap}>
        <MaterialCommunityIcons name="magnify" size={20} color={colors.textMuted} />
        <TextInput
          ref={ref}
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onFocus={onFocus}
          placeholder="Search for a city"
          placeholderTextColor={colors.textFaint}
          autoCorrect={false}
          autoCapitalize="words"
          returnKeyType="search"
          clearButtonMode="never"
          accessibilityLabel="Search for a city"
        />
        {value.length > 0 && (
          <Pressable
            onPress={() => onChangeText('')}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
          >
            <MaterialCommunityIcons name="close-circle" size={18} color={colors.textMuted} />
          </Pressable>
        )}
      </View>

      {active ? (
        <Pressable onPress={onCancel} hitSlop={8} accessibilityRole="button" style={styles.sideBtn}>
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
      ) : (
        <Pressable
          onPress={onToggleUnits}
          style={styles.unitToggle}
          accessibilityRole="switch"
          accessibilityLabel={`Temperature unit: ${units === 'metric' ? 'Celsius' : 'Fahrenheit'}`}
        >
          <Text style={[styles.unit, units === 'metric' && styles.unitActive]}>°C</Text>
          <Text style={[styles.unit, units === 'imperial' && styles.unitActive]}>°F</Text>
        </Pressable>
      )}
    </View>
  );
});

export default SearchBar;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.input,
    borderRadius: 14,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  input: { flex: 1, color: colors.text, fontSize: 16, paddingVertical: 11 },
  sideBtn: { paddingHorizontal: spacing.xs },
  cancel: { color: colors.text, fontSize: 16 },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: colors.input,
    borderRadius: 14,
    padding: 3,
  },
  unit: {
    color: colors.textMuted,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 11,
    overflow: 'hidden',
  },
  unitActive: { color: '#1f2937', backgroundColor: colors.text },
});
