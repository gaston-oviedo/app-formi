import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyATERNnsK2UrBXXi-3R4dNlEIx8AcObO8E",
    authDomain: "formi360-app.firebaseapp.com",
    projectId: "formi360-app",
    storageBucket: "formi360-app.firebasestorage.app",
    messagingSenderId: "726731279096",
    appId: "1:726731279096:web:e1777da2d176707748090d",
    measurementId: "G-346WFHSFXZ"
  };

const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
