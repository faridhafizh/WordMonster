# Word Monster - Setup Guide

## Features Added

### 🔐 Authentication System
- **Optional Login**: Users can skip and play as guest
- **Google Sign-In**: Quick authentication with Google account
- **GitHub Sign-In**: Quick authentication with GitHub account
- **User Profile**: Display user stats (games played, best WPM, best accuracy)
- **Session Persistence**: Stay logged in across sessions

### 🏆 Leaderboard System
- **Global Rankings**: Compete with players worldwide
- **Time Filters**: View Daily, Weekly, or All-Time scores
- **Real-time Updates**: Scores saved automatically after each game
- **Rank Display**: Top 3 players get special medals (👑🥈🥉)

### 🎨 UI/UX Improvements
- **Combo System**: Track consecutive correct words with visual feedback
- **Enhanced Animations**: Smooth transitions, pop effects, and shimmer loading
- **Better Feedback**: Color-coded success/error states with panel glow
- **Responsive Design**: Mobile-optimized layout
- **Loading States**: Skeleton screens and spinners
- **Results Summary**: Post-game stats display

---

## Setup Instructions

### Step 1: Install Dependencies

Run the following command to install required packages:

```bash
npm install firebase
```

### Step 2: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project" and follow the setup wizard
3. Enable **Authentication**:
   - Go to Authentication → Sign-in method
   - Enable **Google** provider
   - Enable **GitHub** provider (optional)
4. Enable **Firestore Database**:
   - Go to Firestore Database
   - Click "Create Database"
   - Start in **test mode** (you can secure rules later)

### Step 3: Get Firebase Configuration

1. In Firebase Console, go to Project Settings (⚙️)
2. Scroll to "Your apps" section
3. Click the Web icon (`</>`)
4. Register your app with a nickname
5. Copy the `firebaseConfig` object

### Step 4: Configure Environment Variables

1. Copy the example env file:
   ```bash
   copy .env.example .env.local
   ```

2. Update `.env.local` with your Firebase credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
   ```

### Step 5: Set Up Firestore Security Rules (Recommended)

In Firebase Console → Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read all profiles but only write their own
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Anyone can read scores, authenticated users can write
    match /scores/{scoreId} {
      allow read: if true;
      allow create: if request.auth != null;
    }
  }
}
```

### Step 6: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## Firestore Database Structure

### Collection: `users`
```typescript
{
  userId: string,        // Firebase Auth UID
  name: string,          // Display name
  email: string,         // Email address
  totalGames: number,    // Total games played
  bestWpm: number,       // Highest WPM achieved
  bestAccuracy: number,  // Best accuracy percentage
  createdAt: Timestamp   // Account creation date
}
```

### Collection: `scores`
```typescript
{
  scoreId: string,       // Unique score ID
  userId: string,        // Firebase Auth UID
  name: string,          // Display name at time of score
  wpm: number,           // Words per minute
  accuracy: number,      // Accuracy percentage
  wordCount: number,     // Total words typed
  timestamp: Timestamp,  // When the game ended
  gameMode: string       // e.g., "60s", "sprint", etc.
}
```

---

## File Structure

```
word-monster/
├── app/
│   ├── components/
│   │   ├── Background.tsx       # Dungeon background with runes/particles
│   │   ├── GamePanel.tsx        # Main game UI (updated with auth)
│   │   ├── Slime.tsx            # Animated slime mascot
│   │   ├── LoginModal.tsx       # Login/signup modal (NEW)
│   │   └── UserMenu.tsx         # User profile dropdown (NEW)
│   ├── leaderboard/
│   │   └── page.tsx             # Leaderboard page (NEW)
│   ├── fonts/
│   │   └── pixelpurl.medium.ttf
│   ├── fonts.ts                 # Font imports
│   ├── globals.css              # Global styles (updated)
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main page (updated with auth)
├── lib/
│   ├── auth-context.tsx         # Auth context provider (NEW)
│   ├── firebase-init.ts         # Firebase initialization (NEW)
│   └── firebase.ts              # Firebase config (NEW)
├── .env.example                 # Environment variables template
└── package.json
```

---

## Usage Flow

### First-Time User
1. Visit the site → Login modal appears
2. Choose to:
   - Sign in with Google
   - Sign in with GitHub
   - Skip and play as guest

### Returning User
1. Visit the site → Automatically logged in (if previously signed in)
2. User menu shows profile stats in top-right corner

### Playing the Game
1. Click "Start Test"
2. Type the displayed word + press Space
3. Continue for 60 seconds
4. View results summary
5. If logged in → Score auto-saves to leaderboard

### Viewing Leaderboard
1. Click "Leaderboard" in navigation
2. Filter by Today/This Week/All Time
3. See your ranking among all players

---

## Troubleshooting

### Firebase Connection Error
- Verify all environment variables are set correctly
- Check that Firestore Database is enabled
- Ensure Firebase project ID matches

### Authentication Not Working
- Confirm OAuth providers are enabled in Firebase Console
- Check that authorized domains include your deployment URL
- For local development, `localhost` is automatically authorized

### Scores Not Saving
- User must be authenticated
- Check Firestore security rules allow writes
- Verify Firebase console shows data in Firestore

---

## Deployment (Vercel)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Deploy

---

## Future Enhancements

- [ ] Word category selection (Fantasy, Tech, Science, etc.)
- [ ] Custom game duration (30s, 60s, 120s)
- [ ] Personal best tracking
- [ ] Achievement system
- [ ] Social sharing (generate result cards)
- [ ] Sound effects toggle
- [ ] Mobile keyboard optimization
- [ ] Multiplayer real-time races

---

## Credits

Developed by **FaridHafizh** © 2026

Built with:
- Next.js 14
- Firebase (Auth + Firestore)
- Tailwind CSS
- React
