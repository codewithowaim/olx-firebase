import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { getFirestore  } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCoJ9fjUQtyNj3PJ1DY_Glrtmc0jIZ6FJk",
  authDomain: "practice-authentication-61a9a.firebaseapp.com",
  projectId: "practice-authentication-61a9a",
  storageBucket: "practice-authentication-61a9a.firebasestorage.app",
  messagingSenderId: "22925921531",
  appId: "1:22925921531:web:760d36ccbe0c47c0d3b45e",
  measurementId: "G-E39BEF89R1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {
    app,
    auth,
    db
}