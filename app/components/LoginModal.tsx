'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  onSkip: () => void
}

export default function LoginModal({ isOpen, onClose, onSkip }: LoginModalProps) {
  const { signInWithGoogle, signInWithGithub } = useAuth()
  const [isClosing, setIsClosing] = useState(false)

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      onClose()
      setIsClosing(false)
    }, 300)
  }

  if (!isOpen) return null

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}>
      <div 
        className={`relative w-full max-w-md bg-gradient-to-br from-slate-900/95 to-purple-900/95 rounded-2xl border border-white/10 shadow-2xl transform transition-all duration-300 ${isClosing ? 'scale-95 translate-y-4' : 'scale-100 translate-y-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="p-8 pb-6">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white mb-2 fantasy-font">Join the Quest</h2>
            <p className="text-slate-300">
              Sign in to save your scores, track progress, and compete on leaderboards
            </p>
          </div>

          {/* Login Buttons */}
          <div className="space-y-3">
            <button
              onClick={signInWithGoogle}
              className="w-full flex items-center justify-center gap-3 px-4 py-3.5 bg-white hover:bg-slate-100 text-slate-900 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] shadow-lg"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            <button
              onClick={signInWithGithub}
              className="w-full flex items-center justify-center gap-3 px-4 py-3.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] border border-white/10"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-1.334-.731-.585-.178-1.444.178-1.444.613.062 1.028.65 1.028.65.598 1.024 1.571.729 1.957.556.06-.434.234-.728.428-.897-2.22-.253-4.555-1.11-4.555-1.11-.734-.586-.179-1.445.177-1.445.614.063 1.029.65 1.029.65.599 1.023 1.572.729 1.957.556.06-.434.233-.728.429-.897-2.22-.253-4.555-1.11-4.555-1.11-.734-.586-.179-1.445.177-1.445.614.063 1.029.65 1.029.65.599 1.023 1.572.729 1.957.556.06-.434.233-.728.429-.897 2.22.253 4.555 1.11 4.555 1.11.734.586.179 1.445-.177 1.445-.614.063-1.029.65-1.029.65-.599 1.023-1.572.729-1.957.556.06-.434.233-.728.429-.897 2.22.253 4.555 1.11 4.555 1.11.734.586.179 1.445-.177 1.445-.614.063-1.029.65-1.029.65-.599 1.023-1.572.729-1.957.556.06-.434.233-.728.429-.897 2.22.253 4.555 1.11 4.555 1.11z"/>
              </svg>
              Continue with GitHub
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gradient-to-br from-slate-900/95 to-purple-900/95 text-slate-400">
                or
              </span>
            </div>
          </div>

          {/* Skip Button */}
          <button
            onClick={onSkip}
            className="w-full px-4 py-3.5 text-slate-300 hover:text-white font-medium transition-colors duration-200 hover:bg-white/5 rounded-xl"
          >
            Skip and Play as Guest
          </button>
        </div>

        {/* Footer */}
        <div className="px-8 pb-8">
          <div className="bg-white/5 rounded-xl p-4">
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Save your high scores
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Track your progress over time
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Compete on global leaderboards
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
