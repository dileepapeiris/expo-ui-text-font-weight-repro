import { Column, Host, TextInput } from '@expo/ui';
import { Text } from '@expo/ui/jetpack-compose';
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

      <RNText style={styles.label}>@expo/ui Text, fontWeight 300 → 900 (bug)</RNText>
      <Host style={styles.ladderHost}>
        <Column spacing={6}>
          {WEIGHTS.map((weight) => (
            <Text key={weight} style={{ fontFamily: FAMILY, fontSize: 24, fontWeight: weight }}>
              {`Weight ${weight}`}
            </Text>
          ))}
          <Text style={{ fontFamily: FAMILY, fontSize: 24, fontStyle: 'italic' }}>
            Italic 400
          </Text>
        </Column>
      </Host>

      <RNText style={styles.label}>@expo/ui nested spans (bug)</RNText>
      <Host style={styles.spanHost}>
        <Text style={{ fontFamily: FAMILY, fontSize: 22, fontWeight: '300' }}>
          Light, <Text style={{ fontWeight: '900' }}>black</Text> and{' '}
          <Text style={{ fontStyle: 'italic' }}>italic</Text> in one line
        </Text>
      </Host>

      <RNText style={styles.label}>@expo/ui TextInput, fontWeight 900 (bug)</RNText>
      <Host style={styles.inputHost}>
        <TextInput
          defaultValue="Weight 900 input"
          textStyle={{ fontFamily: FAMILY, fontSize: 20, fontWeight: '900' }}
        />
      </Host>

      <RNText style={styles.label}>React Native Text, same family (expected)</RNText>
      <View style={styles.rnBlock}>
        {WEIGHTS.map((weight) => (
          <RNText key={weight} style={[styles.rn, { fontWeight: weight }]}>
            {`Weight ${weight}`}
          </RNText>
        ))}
        <RNText style={[styles.rn, { fontStyle: 'italic' }]}>Italic 400</RNText>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#fff', flexGrow: 1, gap: 8, padding: 20, paddingTop: 56 },
  title: { color: '#111', fontSize: 20, fontWeight: '600' },
  note: { color: '#333', fontSize: 14, lineHeight: 20 },
  label: { color: '#666', fontSize: 12, marginTop: 10, textTransform: 'uppercase' },
  ladderHost: { height: 190 },
  spanHost: { height: 70 },
  inputHost: {
    borderColor: '#c8c8c8',
    borderRadius: 10,
    borderWidth: 1,
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  rnBlock: { gap: 6 },
  rn: { color: '#000', fontFamily: FAMILY, fontSize: 24 },
});
