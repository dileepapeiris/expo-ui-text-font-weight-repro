import { ScrollView, StyleSheet, Text as RNText, View } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <RNText style={styles.title}>Custom family weight ladder</RNText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#fff', flexGrow: 1, gap: 8, padding: 20, paddingTop: 56 },
  title: { color: '#111', fontSize: 20, fontWeight: '600' },
});
