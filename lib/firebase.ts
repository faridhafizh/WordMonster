// Firebase Configuration
// To enable Firebase, create a project at https://console.firebase.google.com
// Then update these values with your project credentials

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "your-api-key",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "your-project.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "your-project-id",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "your-project.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "your-sender-id",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "your-app-id",
}

// Firestore collections structure:
// - users: { userId, name, email, image, createdAt, totalGames, bestWpm, bestAccuracy }
// - scores: { scoreId, userId, name, wpm, accuracy, wordCount, timestamp, gameMode }
