import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyCnjdtbXfF6WUCbqDNeqEaS0N-wtPMrWdc',
  authDomain: 'portfoliohub-89725.firebaseapp.com',
  projectId: 'portfoliohub-89725',
  storageBucket: 'portfoliohub-89725.firebasestorage.app',
  messagingSenderId: '266207348569',
  appId: '1:266207348569:web:6bfc53f14a9d7e98ea6e48'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
