// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyASOZhxn67Ht2zsM_kX3H7HNb5A4Li4TGU",
  authDomain: "actividad7-dc5ab.firebaseapp.com",
  projectId: "actividad7-dc5ab",
  storageBucket: "actividad7-dc5ab.firebasestorage.app",
  messagingSenderId: "460373306550",
  appId: "1:460373306550:web:b3625e75c21ab5e3abca17",
  measurementId: "G-HRBJ4C2YD3",
}

let app
let auth
let db

try {
  app = initializeApp(firebaseConfig)
  console.log("[v0] Firebase app inicializada correctamente")

  auth = getAuth(app)

  console.log("[v0] Firebase Auth inicializada:", {
    apiKey: firebaseConfig.apiKey,
    authDomain: firebaseConfig.authDomain,
    projectId: firebaseConfig.projectId,
  })

  db = getFirestore(app)
  console.log("[v0] Firestore inicializada correctamente")
} catch (error) {
  console.error("[v0] Error inicializando Firebase:", error)
  throw error
}

export { auth, db }
export default app
