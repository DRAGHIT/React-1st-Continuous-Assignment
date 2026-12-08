# CampusStore Mobile — Assignment 1

A React Native + Expo mobile app for **CampusStore**, a campus essentials browsing interface where students can explore stationery, snacks, study gear, bottles, and room essentials.

Styled with **NativeWind** (Tailwind CSS for React Native) alongside `StyleSheet.create` and `react-native-safe-area-context`.

## Assignment 1 Scope
- Static CampusStore Home screen (`app/(tabs)/index.tsx`)
- Header with app name (`CampusStore`), tagline (`Ready for your next class`), and campus location badge in a horizontal row (`flex-row`)
- Uncontrolled search `TextInput` with an informative placeholder
- `ScrollView` with a **Shop by Category** section title and introductory text
- Safe area handling via `SafeAreaView` (`edges={['top']}`)

## Tech Stack
- Expo (SDK 58) & Expo Router
- React Native + TypeScript
- NativeWind v4 + Tailwind CSS v3

## Running Locally

```bash
npm install
npx expo start
```

Press `a` for Android emulator, `i` for iOS simulator, or scan the QR code with Expo Go.

## Verification
```bash
npx tsc --noEmit
```
