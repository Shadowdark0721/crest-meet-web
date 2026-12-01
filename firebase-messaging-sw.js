importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyDyfpEYgCj3ngG7xONyn2-dq78m7uyfIao',
  appId: '1:201271271059:web:56f2d95197fd062521b766',
  messagingSenderId: '201271271059',
  projectId: 'crest-meet',
  authDomain: 'crest-meet.firebaseapp.com',
  storageBucket: 'crest-meet.firebasestorage.app',
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notification = payload.notification || {};
  const data = payload.data || {};
  self.registration.showNotification(notification.title || 'Crest Meet', {
    body: notification.body || 'Tienes una reunión',
    icon: 'icons/Icon-192.png',
    badge: 'icons/Icon-192.png',
    tag: data.meeting_id || 'crest-meet',
    data: { url: './' },
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window' }).then((list) => {
    for (const client of list) {
      if ('focus' in client) {
        return client.focus();
      }
    }
    return clients.openWindow('./');
  }));
});
