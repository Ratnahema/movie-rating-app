import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCT1bsDMmYCYGv5E130HBSBUg4c3HXHtwM",
  authDomain: "movie-app-f7d21.firebaseapp.com",
  projectId: "movie-app-f7d21",
  storageBucket: "movie-app-f7d21.firebasestorage.app",
  messagingSenderId: "330295526573",
  appId: "1:330295526573:web:61c7a9bde13c0f3917f224"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();