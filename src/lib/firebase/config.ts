// Firebase Configuration for Bio Zone LMS
// This file should be populated with your actual Firebase project credentials

// To get your Firebase config:
// 1. Go to https://console.firebase.google.com/
// 2. Select your project
// 3. Project Settings -> General -> Your apps -> Web app
// 4. Copy the config object

// For development, you can use the template below:
// Replace the placeholder values with your actual Firebase project settings

// Important: Add these to your .env file with NEXT_PUBLIC prefix:
// - NEXT_PUBLIC_FIREBASE_API_KEY
// - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
// - NEXT_PUBLIC_FIREBASE_PROJECT_ID
// - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
// - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
// - NEXT_PUBLIC_FIREBASE_APP_ID

// Client-side Firebase configuration - use Next.js environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
};

// Firebase initialization state - lazy initialization on client
let appInitialized = false;
let auth: any = null;
let firestore: any = null;

/**
 * Initialize Firebase on the client side
 * This should be called once after the page loads
 */
export async function initializeFirebaseClient() {
  if (appInitialized) return;

  // Only run on the client side
  if (typeof window === "undefined") {
    appInitialized = true;
    return;
  }

  try {
    // @ts-ignore - dynamic import
    await import("firebase/app");
    // @ts-ignore - dynamic import
    await import("firebase/auth");
    // @ts-ignore - dynamic import
    await import("firebase/firestore");

    const { initializeApp } = await import("firebase/app");
    const { getAuth } = await import("firebase/auth");
    const { getFirestore } = await import("firebase/firestore");

    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    firestore = getFirestore(app);

    appInitialized = true;
    console.log("Firebase initialized successfully on client");
  } catch (error) {
    console.error("Firebase initialization error:", error);
  }
}

// Initialize on module load (client only)
// We use a simple approach: check if we're in client environment
if (typeof window !== "undefined") {
  // Don't await here - just call the function which will initialize lazily
  initializeFirebaseClient().then(() => {}).catch(() => {});
}