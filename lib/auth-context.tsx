'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { 
  User, 
  signInWithPopup, 
  GoogleAuthProvider, 
  GithubAuthProvider,
  signOut as firebaseSignOut,
  onAuthStateChanged 
} from 'firebase/auth'
import { auth } from '@/lib/firebase-init'
import { doc, setDoc, getDoc, serverTimestamp, increment } from 'firebase/firestore'
import { db } from '@/lib/firebase-init'

interface AuthContextType {
  user: User | null
  loading: boolean
  signInWithGoogle: () => Promise<void>
  signInWithGithub: () => Promise<void>
  signOut: () => Promise<void>
  saveScore: (wpm: number, accuracy: number, wordCount: number) => Promise<void>
  userProfile: UserProfile | null
}

interface UserProfile {
  name: string
  email: string
  totalGames: number
  bestWpm: number
  bestAccuracy: number
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user)
      if (user) {
        await loadUserProfile(user.uid)
      } else {
        setUserProfile(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const loadUserProfile = async (uid: string) => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid))
      if (userDoc.exists()) {
        setUserProfile(userDoc.data() as UserProfile)
      }
    } catch (error) {
      console.error('Error loading profile:', error)
    }
  }

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider()
    try {
      await signInWithPopup(auth, provider)
    } catch (error) {
      console.error('Google sign in error:', error)
    }
  }

  const signInWithGithub = async () => {
    const provider = new GithubAuthProvider()
    try {
      await signInWithPopup(auth, provider)
    } catch (error) {
      console.error('Github sign in error:', error)
    }
  }

  const signOut = async () => {
    try {
      await firebaseSignOut(auth)
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  const saveScore = async (wpm: number, accuracy: number, wordCount: number) => {
    if (!user) return

    try {
      const userRef = doc(db, 'users', user.uid)
      const userSnap = await getDoc(userRef)

      if (userSnap.exists()) {
        const data = userSnap.data()
        await setDoc(userRef, {
          totalGames: increment(1),
          bestWpm: Math.max(data.bestWpm || 0, wpm),
          bestAccuracy: Math.max(data.bestAccuracy || 0, accuracy),
        }, { merge: true })
      } else {
        await setDoc(userRef, {
          name: user.displayName || 'Anonymous',
          email: user.email,
          totalGames: 1,
          bestWpm: wpm,
          bestAccuracy: accuracy,
          createdAt: serverTimestamp(),
        })
      }

      // Save individual score
      const scoreRef = doc(db, 'scores', `${user.uid}_${Date.now()}`)
      await setDoc(scoreRef, {
        userId: user.uid,
        name: user.displayName || 'Anonymous',
        wpm,
        accuracy,
        wordCount,
        timestamp: serverTimestamp(),
        gameMode: '60s',
      })
    } catch (error) {
      console.error('Error saving score:', error)
    }
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      signInWithGoogle, 
      signInWithGithub, 
      signOut,
      saveScore,
      userProfile
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
