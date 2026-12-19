import { MaterialCommunityIcons } from '@expo/vector-icons';
import { weatherIconName } from '../utils/weatherVisuals';
import { colors } from '../theme';

export default function WeatherIcon({ weather, size = 32, color = colors.text, style }) {
  return (
    <MaterialCommunityIcons
      name={weatherIconName(weather)}
      size={size}
      color={color}
      style={style}
      accessibilityLabel={weather?.description}
    />
  );
}
