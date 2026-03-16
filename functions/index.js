const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

// Trigger bila ada hebahan baru
exports.notifyNewHebahan = functions.firestore
  .document('hebahan/{docId}')
  .onCreate(async (snap) => {
    const data = snap.data();
    
    const message = {
      notification: {
        title: '📢 Hebahan Baru!',
        body: data.title || 'Ada hebahan baru dari KK Kulim'
      },
      topic: 'semua-pelajar'
    };

    await admin.messaging().send(message);
    console.log('Notification sent:', data.title);
  });

// Trigger bila ada aktiviti baru
exports.notifyNewAktiviti = functions.firestore
  .document('aktiviti/{docId}')
  .onCreate(async (snap) => {
    const data = snap.data();
    
    const message = {
      notification: {
        title: '🎉 Aktiviti Baru!',
        body: data.title || 'Ada aktiviti baru dari KK Kulim'
      },
      topic: 'semua-pelajar'
    };

    await admin.messaging().send(message);
    console.log('Notification sent:', data.title);
  });
