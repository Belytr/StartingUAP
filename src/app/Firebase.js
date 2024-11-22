import { initializeApp } from "firebase/app";
import { getStorage, ref as storageRef } from "firebase/storage";
import { getDatabase, ref as dbRef } from 'firebase/database';
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  databaseURL: process.env.FIREBASE_DATABASE_URL,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = storageRef(getStorage(app));
export const db = dbRef(getDatabase(app));
export const db1 = getDatabase(app);

let messaging;
if (typeof window !== "undefined" && typeof navigator !== "undefined") {
  messaging = getMessaging(app);
}

export const getFCMToken = async (setToken) => {
  if (!messaging) {
    console.warn('Firebase Messaging is not initialized');
    return;
  }

  try {
    const currentToken = await getToken(messaging, { vapidKey: 'BDXcXZpsr8S7dp9YVLrVkDdJGqV49GncT0ZHtxJiQQ-ODNYOiTPAVLnOgUNm03pYUVJ-aMSImoVA3bQ1TaqoS5s' });
    if (currentToken) {
      console.log('FCM Token:', currentToken);
      setToken(currentToken);
    } else {
      console.log('No registration token available. Request permission to generate one.');
    }
  } catch (err) {
    console.log('An error occurred while retrieving token. ', err);
  }
};
