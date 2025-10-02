# 📱 Project01 - React Native App

Welcome to **Project01**! This is a beginner-friendly React Native application that demonstrates basic mobile app development concepts.

## 🌟 What's Inside

This app includes several interactive components to help you learn React Native:

- **FlatCards** - Colorful horizontal cards with responsive design
- **ElevateCard** - Cards with shadow effects and elevation
- **FancyCard** - Stylized cards with advanced styling
- **ActionCard** - Interactive cards with user actions
- **ContactList** - A simple contact management interface

## 🎯 Features

- ✅ Cross-platform (iOS & Android)
- ✅ Dark/Light mode support
- ✅ Responsive design
- ✅ Component-based architecture
- ✅ TypeScript support

## 📋 Prerequisites

Before you start, make sure you have:

- **Node.js** (v14 or higher)
- **React Native CLI**
- **Android Studio** (for Android development)
- **Xcode** (for iOS development - macOS only)

> **New to React Native?** Check out the [official setup guide](https://reactnative.dev/docs/set-up-your-environment) first!

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Navigate to project directory
cd Project01

# Install dependencies
npm install
```

### 2. Start Metro Server

```bash
# Start the React Native packager
npm start
```

### 3. Run on Device/Simulator

**For Android:**
```bash
npm run android
```

**For iOS:**
```bash
# Install iOS dependencies (first time only)
cd ios && pod install && cd ..

# Run on iOS
npm run ios
```

## 📁 Project Structure

```
Project01/
├── components/          # Reusable UI components
│   ├── FlatCard.tsx    # Horizontal card layout
│   ├── ElevateCard.tsx # Cards with shadow effects
│   ├── FancyCard.tsx   # Styled cards
│   ├── ActionCard.tsx  # Interactive cards
│   └── ContactList.tsx # Contact management
├── android/            # Android-specific code
├── ios/                # iOS-specific code
├── App.tsx            # Main app component
└── package.json       # Project dependencies
```

## 🎨 What You'll Learn

- **Basic Components**: View, Text, SafeAreaView
- **Styling**: StyleSheet, Flexbox layouts
- **Theming**: Dark/Light mode implementation
- **Component Architecture**: Reusable components
- **TypeScript**: Type-safe React Native development

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro server |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm test` | Run tests |
| `npm run lint` | Check code quality |

## 🔧 Development Tips

### Hot Reloading
- Save any file to see changes instantly
- Shake device or press **Ctrl+M** (Android) / **Cmd+D** (iOS) for dev menu

### Debugging
- Use **Flipper** for advanced debugging
- Enable **Remote Debugging** for Chrome DevTools
- Use `console.log()` for quick debugging

## 📱 Testing Your App

1. **Physical Device**: Enable USB debugging and connect your device
2. **Android Emulator**: Use Android Studio's AVD Manager
3. **iOS Simulator**: Use Xcode's simulator (macOS only)

## 🆘 Common Issues & Solutions

### Metro Server Issues
```bash
# Clear cache and restart
npx react-native start --reset-cache
```

### Android Build Issues
```bash
# Clean and rebuild
cd android && ./gradlew clean && cd ..
npx react-native run-android
```

### iOS Build Issues
```bash
# Reinstall pods
cd ios && pod deintegrate && pod install && cd ..
```

## 📚 Next Steps

Ready to expand your knowledge? Try these:

1. **Add Navigation**: Implement React Navigation
2. **State Management**: Learn Redux or Context API
3. **API Integration**: Fetch data from REST APIs
4. **Local Storage**: Implement AsyncStorage
5. **Animations**: Add Reanimated for smooth animations

## 🔗 Helpful Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Native Tutorial](https://reactnative.dev/docs/tutorial)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [NativeBase](https://nativebase.io/) - UI Components

## 🤝 Contributing

This is a learning project! Feel free to:
- Add new components
- Improve existing code
- Fix bugs
- Add documentation

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Coding! 🎉**

> Remember: Every expert was once a beginner. Keep practicing and building awesome apps!