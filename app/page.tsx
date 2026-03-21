'use client'

import { useState, useEffect } from 'react'
import Background from './components/Background'
import GamePanel from './components/GamePanel'
import Slime from './components/Slime'
import LoginModal from './components/LoginModal'
import UserMenu from './components/UserMenu'
import { AuthProvider, useAuth } from '@/lib/auth-context'

function HomeContent() {
  const [slimeAnimation, setSlimeAnimation] = useState<'idle' | 'jump' | 'shake'>('idle')
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [isGuest, setIsGuest] = useState(false)
  const [hasPlayedBefore, setHasPlayedBefore] = useState(false)
  
  const { user, loading, saveScore } = useAuth()

  useEffect(() => {
    // Check if user has visited before
    const visited = localStorage.getItem('wordMonsterVisited')
    if (!visited && !user) {
      // Show login modal on first visit
      setShowLoginModal(true)
      localStorage.setItem('wordMonsterVisited', 'true')
    }
    setHasPlayedBefore(!!visited)
  }, [user])

  const handleSlimeAnimation = (animation: 'idle' | 'jump' | 'shake') => {
    setSlimeAnimation(animation)
    if (animation !== 'idle') {
      setTimeout(() => {
        setSlimeAnimation('idle')
      }, 500)
    }
  }

  const handleGameComplete = async (wpm: number, accuracy: number, wordCount: number) => {
    if (user) {
      await saveScore(wpm, accuracy, wordCount)
    }
  }

  const handleSkipLogin = () => {
    setShowLoginModal(false)
    setIsGuest(true)
  }

  const handleLoginSuccess = () => {
    setShowLoginModal(false)
    setIsGuest(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="relative min-h-screen">
      <Background />
      
      {/* Top Navigation */}
      <nav className="absolute top-0 left-0 right-0 p-4 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            {!user && !isGuest && (
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                Sign In
              </button>
            )}
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/leaderboard"
              className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 012 2h2a2 2 0 012-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="hidden sm:inline">Leaderboard</span>
            </a>
            {user && <UserMenu />}
          </div>
        </div>
      </nav>

      <GamePanel 
        onSlimeAnimation={handleSlimeAnimation} 
        onGameComplete={handleGameComplete}
        isGuest={!user && isGuest}
      />
      <Slime animation={slimeAnimation} />
      
      <footer className="absolute bottom-0 w-full p-4 text-center z-10">
        <div className="bg-black bg-opacity-20 backdrop-blur-sm p-2 rounded-md inline-block">
          <p className="text-xs text-slate-300">
            © 2026 <span className="font-bold text-slate-100">FaridHafizh</span>. All rights reserved.
          </p>
        </div>
      </footer>

      <LoginModal 
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSkip={handleSkipLogin}
      />
    </main>
  )
}

export default function Home() {
  return (
    <AuthProvider>
      <HomeContent />
    </AuthProvider>
  )
}
