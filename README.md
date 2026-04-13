# 🎮 Word Monster - WPM Test

> Test your typing speed with fantasy and tech terminology in a mystical dungeon setting!

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![Firebase](https://img.shields.io/badge/Firebase-Enabled-ffa000?logo=firebase)](https://firebase.google.com)

## ✨ Features

### 🎯 Core Gameplay
- **Flexible Time Challenges**: Choose between 15s, 30s, or 60s typing tests.
- **WPM Calculation**: Real-time words per minute tracking
- **Accuracy Tracking**: Monitor your typing precision
- **Combo System**: Build streaks for visual feedback
- **Dynamic Word Display**: Auto-scaling text for longer words

### 🔐 User System (Optional)
- **Sign In with Google**: Quick one-click authentication
- **Sign In with GitHub**: Alternative OAuth login
- **Guest Mode**: Play without creating an account
- **Profile Stats**: Track your personal bests
- **Auto-Save Scores**: Your best performances saved automatically

### 🏆 Competitive Features
- **Global Leaderboard**: Compete with players worldwide
- **Time Filters**: Daily, Weekly, and All-Time rankings
- **Medal System**: Special badges for top 3 players
- **Score History**: View all your past performances

### 🎨 Visual Experience
- **Fantasy Dungeon Theme**: Immersive dark atmosphere
- **Animated Slime Mascot**: Reactive character that jumps/shakes
- **Smooth Animations**: Polished transitions and effects
- **Responsive Design**: Works on desktop and mobile
- **Accessibility**: Keyboard-friendly interface

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/faridhafizh/WordMonster
   cd word-monster
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Firebase** (for auth & leaderboard)
   ```bash
   npm install firebase
   ```

4. **Set up environment variables**
   ```bash
   # Copy the example file
   copy .env.example .env.local
   
   # Edit .env.local with your Firebase credentials
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## 📖 Firebase Setup

### 1. Create Firebase Project

1. Visit [Firebase Console](https://console.firebase.google.com)
2. Click **"Add Project"**
3. Follow the setup wizard

### 2. Enable Authentication

1. Go to **Authentication** → **Sign-in method**
2. Enable **Google** provider
3. Enable **GitHub** provider (optional)

### 3. Create Firestore Database

1. Go to **Firestore Database**
2. Click **"Create Database"**
3. Start in **test mode**

### 4. Get Configuration

1. Go to **Project Settings** (⚙️)
2. Scroll to **"Your apps"**
3. Click Web icon `</>`
4. Copy the `firebaseConfig` object
5. Paste values into `.env.local`

### 5. Security Rules

In Firestore → Rules, add:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    match /scores/{scoreId} {
      allow read: if true;
      allow create: if request.auth != null;
    }
  }
}
```

---

## 🎮 How to Play

1. **Start Game**: Click "Start Test" button
2. **Type Words**: Match the displayed word exactly
3. **Press Space**: Submit each word with spacebar
4. **Build Combos**: Get 5+ consecutive correct for bonus feedback
5. **Finish**: After your selected time, view your results
6. **Compete**: Logged-in users auto-save to leaderboard

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 16** | React framework with App Router |
| **Firebase Auth** | User authentication (Google/GitHub) |
| **Firestore** | Real-time database for scores |
| **Tailwind CSS 4** | Utility-first styling |
| **TypeScript** | Type-safe development |
| **CSS Animations** | Smooth visual effects |

---

## 📁 Project Structure

```
word-monster/
├── app/
│   ├── components/
│   │   ├── Background.tsx       # Dungeon atmosphere
│   │   ├── GamePanel.tsx        # Game UI & logic
│   │   ├── Slime.tsx            # Mascot animations
│   │   ├── LoginModal.tsx       # Auth modal
│   │   └── UserMenu.tsx         # Profile dropdown
│   ├── leaderboard/
│   │   └── page.tsx             # Rankings page
│   ├── fonts/
│   │   └── pixelpurl.medium.ttf
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main game page
├── lib/
│   ├── auth-context.tsx         # Auth state management
│   ├── firebase-init.ts         # Firebase setup
│   └── firebase.ts              # Config exports
├── .env.example                 # Environment template
├── SETUP_GUIDE.md               # Detailed setup
└── package.json
```

---

## 🎯 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API key | Yes* |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Auth domain | Yes* |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Project ID | Yes* |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Storage bucket | Yes* |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Sender ID | Yes* |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | App ID | Yes* |

*Required only for auth/leaderboard features. Game works without Firebase in guest mode.

---

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in [Vercel](https://vercel.com/new)
3. Add environment variables
4. Deploy automatically

### Environment Variables in Vercel

Add all `NEXT_PUBLIC_*` variables in:
**Project Settings** → **Environment Variables**

---

## 📊 Database Schema

### `users` Collection
```typescript
{
  userId: string;        // Firebase UID
  name: string;          // Display name
  email: string;         // Email
  totalGames: number;    // Games played
  bestWpm: number;       // Best WPM
  bestAccuracy: number;  // Best accuracy %
  createdAt: Timestamp;  // Sign-up date
}
```

### `scores` Collection
```typescript
{
  scoreId: string;       // Unique ID
  userId: string;        // Firebase UID
  name: string;          // Player name
  wpm: number;           // Words per minute
  accuracy: number;      // Accuracy %
  wordCount: number;     // Words typed
  timestamp: Timestamp;  // Game end time
  gameMode: string;      // e.g., "60s"
}
```

---

## 🎨 Customization

### Change Theme Colors

Edit `app/globals.css`:
```css
.dungeon-bg {
  background: 
    radial-gradient(ellipse at 20% 80%, rgba(120, 50, 150, 0.15)),
    /* Add your custom colors */
}
```

### Add Word Categories

Edit `app/components/GamePanel.tsx`:
```typescript
const WORD_LIST = [
  'goblin', 'slime', 'dragon', // Add your words here
]
```

---

## 🐛 Troubleshooting

### Login Not Working
- Check Firebase OAuth providers are enabled
- Verify environment variables are set
- Ensure authorized domains include your URL

### Scores Not Saving
- User must be authenticated
- Check Firestore security rules
- Verify Firebase console shows data

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

---

## 📝 License

MIT License - feel free to use this project for learning or personal use.

---

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

---

## 📧 Contact

Developed by **FaridHafizh** © 2026

---

## 🙏 Acknowledgments

- Fonts: [Cinzel](https://fonts.google.com/specimen/Cinzel), [Inter](https://fonts.google.com/specimen/Inter)
- Icons: Heroicons
- Inspired by: Monkeytype, 10FastFingers, TypeRacer
