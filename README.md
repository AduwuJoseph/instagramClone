# Instagram Clone - React Native App

A fully functional Instagram-like mobile application built with React Native, featuring a modern UI and core social media functionalities.

## Features

### ✨ Core Features
- **Authentication System** - Mock authentication with user management
- **Home Feed** - Instagram-like post feed with infinite scroll
- **Stories** - Story creation, viewing, and highlights
- **Search & Explore** - User search and content discovery
- **Camera Integration** - Photo capture and post creation
- **User Profiles** - Complete profile management with post grids
- **Social Interactions** - Like, comment, and follow functionality

### 🛠 Technical Features
- **React Navigation** - Tab and stack navigation
- **Redux Toolkit** - State management for posts, users, and auth
- **TypeScript** - Full type safety throughout the app
- **Modern UI** - Dark theme with Instagram-inspired design
- **Responsive Design** - Optimized for different screen sizes

## Installation & Setup

### Prerequisites
- Node.js (version 20.19.4 or higher recommended)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: iOS Setup (macOS only)
```bash
cd ios
pod install
cd ..
```

### Step 3: Run the Application

For Android:
```bash
npx react-native run-android
```

For iOS:
```bash
npx react-native run-ios
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── PostCard.tsx    # Instagram post component
│   └── StoryList.tsx   # Stories horizontal list
├── navigation/          # Navigation configuration
│   ├── AppNavigator.tsx
│   └── MainTabNavigator.tsx
├── screens/            # Screen components
│   ├── HomeScreen.tsx
│   ├── SearchScreen.tsx
│   ├── CameraScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── ActivityScreen.tsx
│   └── AuthScreen.tsx
├── store/              # Redux store and slices
│   ├── index.ts
│   ├── authSlice.ts
│   ├── postsSlice.ts
│   └── hooks.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── utils/              # Utilities and mock data
    └── mockData.ts
```

## Key Features Implemented

### 📱 Instagram-like UI
- Dark theme with modern design
- Tab navigation with 5 main screens
- Stories horizontal scroll
- Post feed with like/comment functionality
- Search and explore grid
- User profile with post grid

### 🔧 Technical Implementation
- Redux Toolkit for state management
- TypeScript for type safety
- React Navigation for routing
- Mock data for demonstration
- Responsive design principles

This project demonstrates modern React Native development with a complete Instagram-like social media app.

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
