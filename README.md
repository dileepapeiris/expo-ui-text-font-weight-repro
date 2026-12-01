# @expo/ui Android: custom font family ignores `fontWeight` and `fontStyle`

Reproduction for [expo/expo#54648](https://github.com/expo/expo/issues/54648).

On Android, `@expo/ui` `Text`, nested text spans and `TextInput` always render
the **regular** face of a custom font family. `fontWeight` and
`fontStyle: 'italic'` are ignored, while React Native's own `Text` picks the
matching face from the same family.

## Versions

| Package | Version |
| --- | --- |
| `expo` | 58.1.0 |
| `@expo/ui` | 58.0.30 |
| `expo-font` | 58.0.12 |
| `react-native` | 0.88.1 |
| `@expo-google-fonts/merriweather` | 0.4.2 |

