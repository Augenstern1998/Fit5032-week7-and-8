// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAfQuwLjxZMeaovlVjKyLzi80an7rqK6xA",
  authDomain: "week7-weiyang.firebaseapp.com",
  projectId: "week7-weiyang",
  storageBucket: "week7-weiyang.firebasestorage.app",
  messagingSenderId: "507876023281",
  appId: "1:507876023281:web:0d634ffd284e1fefc38250"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const db = getFirestore(app);
const auth = getAuth(app);

// Export Firebase services
export { db, auth };
