import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import SearchBar from '../components/SearchBar';
import SearchResults from '../components/SearchResults';
import FavoritesBar from '../components/FavoritesBar';
import CurrentWeather from '../components/CurrentWeather';
import HourlyForecast from '../components/HourlyForecast';
import DailyForecast from '../components/DailyForecast';
import AirQuality from '../components/AirQuality';
import DetailsGrid from '../components/DetailsGrid';
import { Banner, ErrorView, LoadingView, WelcomeView } from '../components/StatusViews';

import { useWeather } from '../hooks/useWeather';
import { useCitySearch } from '../hooks/useCitySearch';
import { useSettings } from '../context/SettingsContext';
import { buildDailyForecast, timeAgo } from '../utils/format';
import { weatherGradient } from '../utils/weatherVisuals';
import { colors, spacing } from '../theme';

export default function HomeScreen() {
  const settings = useSettings();
  const weather = useWeather();
  const { place, data } = weather;

  const searchRef = useRef(null);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchActive = searchFocused || query.length > 0;
  const search = useCitySearch(query);

  const daily = useMemo(
    () => (data ? buildDailyForecast(data.forecast.list, data.forecast.city.timezone).slice(0, 6) : []),
    [data]
  );
  const gradient = weatherGradient(data?.current.weather[0]);

  const closeSearch = useCallback(() => {
    setQuery('');
    setSearchFocused(false);
    Keyboard.dismiss();
  }, []);

  const openSearch = useCallback(() => searchRef.current?.focus(), []);

  const selectPlace = useCallback(
    (selected) => {
      closeSearch();
      settings.addRecent(selected);
      weather.load(selected);
    },
    [closeSearch, settings, weather]
  );

  const handleUseLocation = useCallback(() => {
    closeSearch();
    weather.loadCurrentLocation();
  }, [closeSearch, weather]);

  const renderBody = () => {
    if (weather.booting || !settings.hydrated) return <LoadingView message="" />;
    if (!data) {
      if (weather.loading) return <LoadingView />;
      if (weather.error) {
        return <ErrorView message={weather.error} onRetry={weather.retry} onSearch={openSearch} />;
      }
      return <WelcomeView onUseLocation={handleUseLocation} onSearch={openSearch} />;
    }

    const { current, forecast, air } = data;
    return (
      <View style={weather.loading && styles.dimmed}>
        <CurrentWeather
          place={place}
          current={current}
          today={daily[0]}
          units={settings.units}
          isFavorite={settings.isFavorite(place)}
          onToggleFavorite={() => settings.toggleFavorite(place)}
        />
        <HourlyForecast current={current} forecast={forecast} units={settings.units} />
        <DailyForecast days={daily} tz={forecast.city.timezone} units={settings.units} />
        <AirQuality air={air} />
        <DetailsGrid current={current} units={settings.units} />
        <Text style={styles.footer}>
          {weather.isStale
            ? `Showing saved data from ${timeAgo(data.fetchedAt)}`
            : `Updated ${timeAgo(data.fetchedAt)}`}
          {'  ·  '}Data by OpenWeather
        </Text>
      </View>
    );
  };

  return (
    <LinearGradient colors={gradient} style={styles.flex}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.flex} edges={['top', 'left', 'right']}>
        <SearchBar
          ref={searchRef}
          value={query}
          onChangeText={setQuery}
          onFocus={() => setSearchFocused(true)}
          active={searchActive}
          onCancel={closeSearch}
          units={settings.units}
          onToggleUnits={settings.toggleUnits}
        />

        {searchActive ? (
          <SearchResults
            query={query}
            {...search}
            recents={settings.recents}
            onSelect={selectPlace}
            onUseLocation={handleUseLocation}
            onClearRecents={settings.clearRecents}
          />
        ) : (
          <ScrollView
            style={styles.flex}
            contentContainerStyle={styles.content}
            refreshControl={
              data ? (
                <RefreshControl
                  refreshing={weather.refreshing}
                  onRefresh={weather.refresh}
                  tintColor={colors.text}
                  colors={['#1f2937']}
                />
              ) : undefined
            }
          >
            <FavoritesBar
              favorites={settings.favorites}
              activePlace={place}
              onSelect={selectPlace}
              onRemove={settings.toggleFavorite}
            />
            {weather.loading && data && (
              <ActivityIndicator color={colors.text} style={{ marginBottom: spacing.sm }} />
            )}
            {weather.error && data && (
              <Banner message={weather.error} onDismiss={weather.dismissError} />
            )}
            {renderBody()}
          </ScrollView>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: spacing.lg, paddingBottom: 40 },
  dimmed: { opacity: 0.6 },
  footer: {
    color: colors.textFaint,
    fontSize: 12,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
