# Login UI 🔐

A cross-platform login interface built with Expo and React Native. This project demonstrates a modern, responsive login screen UI that works seamlessly on iOS, Android, and web.

## Features

- **Cross-platform**: Runs on iOS, Android, and web using Expo
- **TypeScript**: Fully typed with TypeScript for better development experience
- **Modern UI**: Built with React Native and includes glass effect styling
- **Responsive Design**: Adapts to different screen sizes and orientations
- **File-based Routing**: Uses Expo Router for intuitive navigation
- **Smooth Animations**: Powered by React Native Reanimated for fluid transitions

## Screenshot

![Login UI Screenshot](./assets/images/login-ui-screenshot.png)

## Tech Stack

- **Framework**: [Expo](https://expo.dev) ~55.0
- **Language**: [TypeScript](https://www.typescriptlang.org/) ~5.9
- **Runtime**: React 19.2, React Native 0.83
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) ~55.0
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) 4.2
- **UI Effects**: [Expo Glass Effect](https://docs.expo.dev/modules/expo-glass-effect/)

## Getting Started

### Prerequisites

- Node.js and npm
- Expo CLI (installed via npm)
- Optional: Xcode (for iOS) or Android Studio (for Android)

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

### Running the App

After starting the dev server, you can run the app on:

- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Web**: Press `w` in the terminal
- **Expo Go**: Scan the QR code with the [Expo Go](https://expo.dev/go) app

Or use the provided npm scripts:

```bash
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

## Project Structure

```
src/
├── app/
│   ├── _layout.tsx    # Root layout and navigation setup
│   └── index.tsx      # Home/login screen
assets/
├── images/            # App images and icons
└── expo.icon/         # Icon assets
```

## Available Scripts

- `npm start` - Start the development server
- `npm run android` - Start on Android emulator
- `npm run ios` - Start on iOS simulator
- `npm run web` - Start on web
- `npm run reset-project` - Reset project to clean state
- `npm run lint` - Run ESLint

## Development

### TypeScript

This project is fully typed with TypeScript. Configuration is in [`tsconfig.json`](tsconfig.json).

### Styling

Use React Native's built-in styles and Expo's Glass Effect module for modern UI components. The app is configured with portrait orientation by default.

### Navigation

File-based routing with Expo Router. All routes are automatically generated from files in the `src/app/` directory.

## Building for Production

### iOS
```bash
npm run ios -- --configuration Release
```

### Android
```bash
npm run android -- --configuration Release
```

### Web
```bash
npm run web
```

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)

## License

This project is private and for educational purposes.
