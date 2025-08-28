// Firebase Cloud Messaging Service Worker
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js")
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js")

// Declare the firebase variable before using it
const firebase = self.firebase

// Initialize the Firebase app in the service worker
firebase.initializeApp({
  apiKey: "AIzaSyASOZhxn67Ht2zsM_kX3H7HNb5A4Li4TGU",
  authDomain: "actividad7-dc5ab.firebaseapp.com",
  projectId: "actividad7-dc5ab",
  storageBucket: "actividad7-dc5ab.firebasestorage.app",
  messagingSenderId: "460373306550",
  appId: "1:460373306550:web:b3625e75c21ab5e3abca17",
  measurementId: "G-HRBJ4C2YD3",
})

// Retrieve an instance of Firebase Messaging so that it can handle background messages
const messaging = firebase.messaging()

messaging.onBackgroundMessage((payload) => {
  console.log("[firebase-messaging-sw.js] Received background message ", payload)

  const notificationTitle = payload.notification.title
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/icon-192x192.png",
    badge: "/icon-192x192.png",
    tag: "appointment-reminder",
    requireInteraction: true,
    actions: [
      {
        action: "view",
        title: "Ver Cita",
      },
      {
        action: "dismiss",
        title: "Cerrar",
      },
    ],
  }

  self.registration.showNotification(notificationTitle, notificationOptions)
})
