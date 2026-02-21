
/**
 * Servis Notifikasi Push (Simulasi FCM HTTP v1)
 * Nota: Dalam persekitaran produksi, panggilan ini harus dibuat ke API Backend (Node.js/Firebase Functions)
 * yang memegang kunci akaun perkhidmatan Firebase yang selamat.
 */

export const sendPushNotification = async (title: string, summary: string) => {
  // Simulasi payload untuk FCM HTTP v1 API
  const fcmPayload = {
    message: {
      topic: "announcements",
      notification: {
        title: `HEBAHAN BARU: ${title}`,
        body: summary.length > 100 ? `${summary.substring(0, 97)}...` : summary
      },
      webpush: {
        fcm_options: {
          link: window.location.origin // Pautan untuk dibuka apabila notifikasi diklik
        },
        notification: {
          icon: "/icon-192x192.png", // Path ke ikon aplikasi anda
          badge: "/badge-72x72.png"
        }
      }
    }
  };

  console.log("Menghantar Payload FCM:", fcmPayload);

  try {
    // Simulasi panggilan fetch ke endpoint API Backend anda
    // Di backend, anda akan menggunakan Firebase Admin SDK:
    // admin.messaging().send(fcmPayload)
    
    const response = await new Promise((resolve) => {
      setTimeout(() => {
        // Simulasi respon berjaya 95% daripada masa
        const success = Math.random() > 0.05;
        resolve({ ok: success, status: success ? 200 : 500 });
      }, 1500);
    });

    return (response as any).ok;
  } catch (error) {
    console.error("Gagal menghantar notifikasi:", error);
    return false;
  }
};
