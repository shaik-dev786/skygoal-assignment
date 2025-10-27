// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDqkmfzTRHpJFcFdHtnDAZkH4SiLIOjjCg",
  authDomain: "skygoal-assignment.firebaseapp.com",
  projectId: "skygoal-assignment",
  storageBucket: "skygoal-assignment.firebasestorage.app",
  messagingSenderId: "432315982015",
  appId: "1:432315982015:web:322e3637f86e95527c260a",
  measurementId: "G-Z4SW713VSM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);