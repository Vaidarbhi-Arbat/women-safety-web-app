// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
/* TODO Add SDKs for Firebase products that you want to use*/
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBV2363lYawNE6rwgkvREKA-p3xxHvlA5o",
//   authDomain: "women-safety-f63d8.firebaseapp.com",
//   projectId: "women-safety-f63d8",
//   storageBucket: "women-safety-f63d8.firebasestorage.app",
//   messagingSenderId: "878530718799",
//   appId: "1:878530718799:web:b0f7300f69f73c677dce3a"
// };

// Initialize Firebase
// const app = initializeApp(firebaseConfig);




// Import Firebase SDK

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {

    apiKey: "AIzaSyBV2363lYawNE6rwgkvREKA-p3xxHvlA5o",

    authDomain: "women-safety-f63d8.firebaseapp.com",

    projectId: "women-safety-f63d8",

    storageBucket: "women-safety-f63d8.firebasestorage.app",

    messagingSenderId: "878530718799",

    appId: "1:878530718799:web:b0f7300f69f73c677dce3a"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);