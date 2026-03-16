import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyDlvRXTHNjpo84ScgkFF4RvHUAhvy9E87Q",
  authDomain: "epelajar-kkkulim.firebaseapp.com",
  projectId: "epelajar-kkkulim",
  storageBucket: "epelajar-kkkulim.firebasestorage.app",
  messagingSenderId: "3586393659",
  appId: "1:3586393659:web:d911ae64c49ed4be147e1e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const messaging = getMessaging(app);

export const requestNotificationPermission = async () => {
  try {
    const token = await getToken(messaging, {
      vapidKey: 'BKXgHu3lthRYLvJ39GEjiLGLfHx1b9snSiMtVbmhQrreEENV2G2XKXVjjrZkm-IsuWV_WqHWIK56t4aviRXqe-U'
    });
    if (token) {
      console.log('FCM Token:', token);
      return token;
    }
  } catch (error) {
    console.error('Notification permission error:', error);
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
