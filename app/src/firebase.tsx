import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDiCViL3qodQOqV1Pn86KCbOSPny-8B27E",
  authDomain: "dreambowl-50fdb.firebaseapp.com",
  projectId: "dreambowl-50fdb",
  storageBucket: "dreambowl-50fdb.firebasestorage.app",
  messagingSenderId: "40967603449",
  appId:"1:40967603449:android:b6a966deef3770f7124e28" ,
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
export default app