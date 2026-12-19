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
<<<<<<< HEAD
=======

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
});
>>>>>>> bcedc109bf63f47ecbc435a8026f5f1c872dc142
