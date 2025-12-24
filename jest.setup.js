import 'react-native-gesture-handler/jestSetup';

jest.mock('@react-native-firebase/auth', () => () => ({
  signInWithEmailAndPassword: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  onAuthStateChanged: jest.fn(),
  signOut: jest.fn(),
}));

jest.mock('@react-native-firebase/firestore', () => () => ({
    collection: jest.fn(() => ({
      doc: jest.fn(() => ({
        collection: jest.fn(() => ({
          add: jest.fn(),
          orderBy: jest.fn(() => ({
            onSnapshot: jest.fn(),
          })),
        })),
      })),
    })),
  }));

jest.mock('@react-native-firebase/app', () => ({
    firebase: {
      apps: [],
      initializeApp: jest.fn(),
    },
  }));
