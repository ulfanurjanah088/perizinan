// GANTI DENGAN CONFIG DARI FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyBxGTijXQ-mlVjYXQyd9HOoGxo_EPeqECE",
  authDomain: "perizinan-d7a50.firebaseapp.com",
  databaseURL: "https://perizinan-d7a50-default-rtdb.asia-southeast1.firebasedatabase.app", // WAJIB TAMBAH INI
  projectId: "perizinan-d7a50",
  storageBucket: "perizinan-d7a50.firebasestorage.app",
  messagingSenderId: "988156359929",
  appId: "1:988156359929:web:ed87e50a84f993fa111e28",
  measurementId: "G-V5DXRB0V2V"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();
const auth = firebase.auth();