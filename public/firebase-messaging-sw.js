importScripts('https://www.gstatic.com/firebasejs/11.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDlvRXTHNjpo84ScgkFF4RvHUAhvy9E87Q",
  authDomain: "epelajar-kkkulim.firebaseapp.com",
  projectId: "epelajar-kkkulim",
  storageBucket: "epelajar-kkkulim.firebasestorage.app",
  messagingSenderId: "3586393659",
  appId: "1:3586393659:web:d911ae64c49ed4be147e1e"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Background Message:', payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/web-app-manifest-192x192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
