// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

/*
 Esto no se debe de compartir en un proyecto real
 En este proyecto educativo, por simplicidad para todos, lo utilizamos
 A futuro se reemplaza por variables de emtorno y archivo .env
 */
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA86YFtCjaMxwTy_qHKg5lrKUCp5MrxJ2Q",
  authDomain: "react-proyecto-kwik-e-mart.firebaseapp.com",
  projectId: "react-proyecto-kwik-e-mart",
  storageBucket: "react-proyecto-kwik-e-mart.firebasestorage.app",
  messagingSenderId: "974279374233",
  appId: "1:974279374233:web:2b11c9e991957e51638f08",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//Para el log
const auth = getAuth(app);

export { db, auth };
