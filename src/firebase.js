import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDPuY1kAG6H5tvP3twrTj7cLmo2IkvCLx0", 
    authDomain: "mi-parqueadero-7a194.firebaseapp.com",
    projectId: "mi-parqueadero-7a194",
    storageBucket: "mi-parqueadero-7a194.firebasestorage.app",
    messagingSenderId: "810397712795",
    appId: "1:810397712795:web:0143286851090ce944e13e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);