import React from 'react';
import RootNavigator from './src/navigation/RootNavigator';
import { firebase } from '@react-native-firebase/app';

// NOTE: You'll need to add your own google-services.json file for Android
// and GoogleService-Info.plist for iOS for Firebase to work.
// This is a placeholder initialization.
if (firebase.apps.length === 0) {
  firebase.initializeApp({});
}

const App = () => {
  return <RootNavigator />;
};

export default App;
