importScripts('https://www.gstatic.com/firebasejs/9.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.6.1/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyAjlkl-6cnhBIRm7K5iw1lJMj4cuZngE74",
  authDomain: "startinguap-41d67.firebaseapp.com",
  databaseURL: "https://startinguap-41d67-default-rtdb.firebaseio.com",
  projectId: "startinguap-41d67",
  storageBucket: "startinguap-41d67.appspot.com",
  messagingSenderId: "173252608408",
  appId: "1:173252608408:web:3b4475f8d7edb87fa0abed"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Received background message: ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});