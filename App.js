import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SettingsProvider } from './src/context/SettingsContext';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <HomeScreen />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
