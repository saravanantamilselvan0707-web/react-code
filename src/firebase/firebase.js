import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDc7UW5PZjVwjZ1zhJFJwDaecks68LRQUQ",
  authDomain: "helpherhub-e3133.firebaseapp.com",
  projectId: "helpherhub-e3133",
  storageBucket: "helpherhub-e3133.firebasestorage.app",
  messagingSenderId: "300359997990",
  appId: "1:300359997990:web:78ea17581b2f8da31424e7",
};

const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;