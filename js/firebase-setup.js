// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, ref, onValue, push, set } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAC8TemCt3r4lLiOREbBvcrC7zJLiD1dA",
  authDomain: "postparto-chat.firebaseapp.com",
  databaseURL: "https://postparto-chat-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "postparto-chat",
  storageBucket: "postparto-chat.firebasestorage.app",
  messagingSenderId: "874311387888",
  appId: "1:874311387888:web:3f43d1018e71478f8e1035"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Export para usar en otros módulos
export { db, ref, onValue, push, set };