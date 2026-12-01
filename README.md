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

Device: Pixel-class emulator `Medium_Phone_API_37.0`, Android 17 (API 37).
See [media/emulator-info.txt](media/emulator-info.txt).

## Setup

`app.json` registers one `Merriweather` family through the `expo-font` config
plugin with five faces: weights 300, 400, 700, 900 and a 400 italic. Prebuild
generates `res/font/xml_merriweather.xml` with all five entries and
`MainApplication.kt` registers it with `ReactFontManager.addCustomFont`.

## Run

```sh
npm install
npx expo run:android
```

`@expo/ui` is not in Expo Go, so a development build is required. On
Android 17 the system asks for local network access on first launch; allow it.

## What the screen shows

`App.tsx` renders four blocks with the same family:

1. `@expo/ui` `Text` weight ladder: 300, 400, 700, 900 and an italic line.
2. `@expo/ui` nested spans: a 300 sentence with a 900 span and an italic span.
3. `@expo/ui` `TextInput` with `fontWeight: '900'`.
4. React Native `Text` with the same ladder, as the expected rendering.

## Results

| Block | Expected | Actual |
| --- | --- | --- |
| `Text` weight 300 | Merriweather Light | Regular |
| `Text` weight 400 | Merriweather Regular | Regular |
| `Text` weight 700 | Merriweather Bold | Regular |
| `Text` weight 900 | Merriweather Black | Regular |
| `Text` italic | Merriweather Italic | Regular, upright |
| Nested 900 / italic spans | Black and Italic inside the line | Whole line Regular |
| `TextInput` weight 900 | Merriweather Black | Regular |
| React Native `Text` ladder | Light, Regular, Bold, Black, Italic | Correct |

![@expo/ui ladder vs React Native ladder](media/expo-ui-vs-rn.png)

Left: `@expo/ui` `Text`, every row is the regular face. Right: React Native
`Text`, same family and weights.

## Media

| File | Content |
| --- | --- |
| [media/bug-screen.png](media/bug-screen.png) | Full screen, all four blocks |
| [media/expo-ui-vs-rn.png](media/expo-ui-vs-rn.png) | `@expo/ui` ladder next to the React Native ladder |
| [media/expo-ui-ladder.png](media/expo-ui-ladder.png) | `@expo/ui` ladder crop |
| [media/rn-ladder.png](media/rn-ladder.png) | React Native ladder crop |
| [media/nested-spans.png](media/nested-spans.png) | Nested span line |
| [media/textinput-900.png](media/textinput-900.png) | `TextInput` with weight 900 |
| [media/bug-recording.mp4](media/bug-recording.mp4) | Cold launch recording |
| [media/bug-recording.gif](media/bug-recording.gif) | Same recording as GIF |
| [media/emulator-info.txt](media/emulator-info.txt) | Emulator and host versions |

![Cold launch recording](media/bug-recording.gif)

## Likely cause

`packages/expo-ui/android/src/main/java/expo/modules/ui/TextView.kt`,
`resolveFontFamily()` resolves a custom family with

```kotlin
ReactFontManager.getInstance().getTypeface(name, Typeface.NORMAL, context.assets)
```

so the `FontFamily` handed to Compose only contains the regular typeface. The
weight and style go on the Compose `TextStyle`, but with a single-face
`FontFamily(typeface)` Compose has nothing bolder or italic to select, and it
does not synthesize them. The same call is used for the merged `TextContent`
style, for nested spans and for `TextFieldTextStyleRecord.toTextStyle()`.
`ReactFontManager.getTypeface(name, weight, italic, assets)` already resolves
the matching face from the registered family XML.

## Fix

[patches/expo-ui-android-font-weight.diff](patches/expo-ui-android-font-weight.diff)
changes `resolveFontFamily()` to take the effective weight and style and to
resolve the face with `ReactFontManager.getTypeface(name, weight, italic, assets)`.
`TextContent` passes its weight and style (own props, then the typography
token), nested spans inherit the family, weight and style of their parent, and
`TextInput` passes its weight.

To try it, apply the patch to `node_modules/@expo/ui/android`, remove the
`android.publication` block from `node_modules/@expo/ui/expo-module.config.json`
so Gradle compiles the module from source instead of the prebuilt AAR, and run
`npx expo run:android` again.

| Before (@expo/ui 58.0.30) | After (patched, built from source) |
| --- | --- |
| ![Before](media/before-expo-ui.png) | ![After](media/after-expo-ui.png) |

| File | Content |
| --- | --- |
| [media/fixed-screen.png](media/fixed-screen.png) | Full screen with the patch |
| [media/before-after.png](media/before-after.png) | `@expo/ui` blocks before and after, side by side |
| [media/fixed-recording.mp4](media/fixed-recording.mp4) | Cold launch recording with the patch |
| [media/fixed-recording.gif](media/fixed-recording.gif) | Same recording as GIF |

![Cold launch with the patch](media/fixed-recording.gif)

## Workaround

Register each face as its own family name (for example `Merriweather-Bold`)
and pass that name as `fontFamily`, instead of relying on `fontWeight`.
