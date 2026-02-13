import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCYnGNLp-3IcRRcDLkKWoBVut9wmQ3zsE4",
  authDomain: "todo-app-89abd.firebaseapp.com",
  projectId: "todo-app-89abd",
  storageBucket: "todo-app-89abd.firebasestorage.app",
  messagingSenderId: "144772112457",
  appId: "1:144772112457:web:c98a218e8f725fe15f5f98"
};


const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
