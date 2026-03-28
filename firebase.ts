import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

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

export const requestNotificationPermission = async () => {};
export const onMessageListener = () => new Promise((resolve) => {});
