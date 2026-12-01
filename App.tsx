import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text as RNText, View } from 'react-native';

const FAMILY = 'Merriweather';
const WEIGHTS = ['300', '400', '700', '900'] as const;

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <StatusBar style="dark" />
      <RNText style={styles.title}>Custom family weight ladder</RNText>
      <RNText style={styles.note}>
        "Merriweather" is registered through the expo-font config plugin as one
        family with 300, 400, 700, 900 and 400-italic faces (app.json).
      </RNText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#fff', flexGrow: 1, gap: 8, padding: 20, paddingTop: 56 },
  title: { color: '#111', fontSize: 20, fontWeight: '600' },
  note: { color: '#333', fontSize: 14, lineHeight: 20 },
  label: { color: '#666', fontSize: 12, marginTop: 10, textTransform: 'uppercase' },
});
