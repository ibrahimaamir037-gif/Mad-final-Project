# Campus Lost & Found Network

A React Native Expo app that demonstrates Redux state management, AsyncStorage persistence, navigation, and component-based UI design for a campus lost-and-found system.

## Features
- Home feed with quick navigation
- Lost and found item listings
- Item details with contact flow
- Create report form
- Chat/contact owner screen
- My reports summary

## Architecture
- React Navigation handles screen navigation and parameter passing.
- Redux Toolkit manages the global reports list.
- AsyncStorage stores the reports list for persistence between sessions.
- Multiple reusable screens keep the app modular and responsive.

## State & Storage Approach
- Redux stores the current item reports globally.
- The app hydrates the Redux store from AsyncStorage on launch.
- Every report update is written back to AsyncStorage to preserve user data.

## Challenges Faced
- Synchronizing Redux state with local data storage reliably.
- Designing a clean, responsive flow across seven connected screens.
- Keeping the interface intuitive for both Android and iOS.

## Run the app
1. npm install
2. npx expo start
