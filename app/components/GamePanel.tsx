'use client'

import { useState, useEffect, useRef } from 'react'
import { pixelpurl } from '../fonts'
import { useAuth } from '@/lib/auth-context'


const WORD_LIST = [
  'goblin', 'slime', 'dragon', 'behemoth', 'grimoire', 'vampire',
  'elf', 'orc', 'golem', 'lich', 'wyvern', 'chimera',
  'phoenix', 'griffin', 'hydra', 'minotaur', 'cyclops', 'pegasus',
  'siren', 'succubus', 'incubus', 'valkyrie', 'yokai', 'kitsune',
  'oni', 'tengu', 'kappa', 'ryu', 'shenron', 'kurama',
  'bahamut', 'ifrit', 'shiva', 'leviathan', 'ramuh', 'titan',
  'fenrir', 'carbuncle', 'moogle', 'chocobo', 'cactuar', 'tonberry',
  'algorithm', 'database', 'endpoint', 'function', 'gateway', 'hostname',
  'interface', 'javascript', 'kubernetes', 'localhost', 'middleware', 'namespace',
  'operation', 'protocol', 'query', 'response', 'server', 'typescript',
  'utility', 'variable', 'websocket', 'xmlhttp', 'yaml', 'zipcode'
]

interface GamePanelProps {
  onSlimeAnimation: (animation: 'idle' | 'jump' | 'shake') => void
  onGameComplete: (wpm: number, accuracy: number, wordCount: number) => void
  isGuest: boolean
}

export default function GamePanel({ onSlimeAnimation, onGameComplete, isGuest }: GamePanelProps) {
  const [selectedTime, setSelectedTime] = useState(60)
  const [time, setTime] = useState(60)
  const [correctWords, setCorrectWords] = useState(0)
  const [totalAttempts, setTotalAttempts] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentWord, setCurrentWord] = useState('Ready?')
  const [inputValue, setInputValue] = useState('')
  const [gameEnded, setGameEnded] = useState(false)
  const [lastWpm, setLastWpm] = useState(0)
  const [lastAccuracy, setLastAccuracy] = useState(0)
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const wpmDisplayRef = useRef<HTMLDivElement>(null)
  const accDisplayRef = useRef<HTMLDivElement>(null)
  const wordDisplayRef = useRef<HTMLDivElement>(null)

  const { saveScore, user } = useAuth()

  const wpm = selectedTime > 0 ? Math.round(correctWords / (selectedTime / 60)) : 0
  const accuracy = totalAttempts > 0 ? Math.round((correctWords / totalAttempts) * 100) : 100

  const showNewWord = () => {
    const randomIndex = Math.floor(Math.random() * WORD_LIST.length)
    setCurrentWord(WORD_LIST[randomIndex])

    const wordDisplay = document.getElementById('wordDisplay')
    if (wordDisplay) {
      wordDisplay.classList.remove('animate-word-pop')
      void wordDisplay.offsetWidth
      wordDisplay.classList.add('animate-word-pop')
    }
  }

  const animateStat = (element: HTMLDivElement | null) => {
    if (element) {
      element.classList.remove('animate-stat-pop')
      void element.offsetWidth
      element.classList.add('animate-stat-pop')
    }
  }

  const handleSubmit = () => {
    const typedWord = inputValue.trim().toLowerCase()
    if (!typedWord) return

    setTotalAttempts(prev => prev + 1)

    if (typedWord === currentWord.toLowerCase()) {
      setCorrectWords(prev => prev + 1)
      setCombo(prev => {
        const newCombo = prev + 1
        if (newCombo > maxCombo) setMaxCombo(newCombo)
        return newCombo
      })

      if (panelRef.current) {
        panelRef.current.style.boxShadow = '0 0 60px rgba(126, 200, 80, 0.4)'
        setTimeout(() => {
          if (panelRef.current) panelRef.current.style.boxShadow = ''
        }, 200)
      }

      onSlimeAnimation('jump')
      setInputValue('')
      showNewWord()
    } else {
      setCombo(0)

      if (panelRef.current) {
        panelRef.current.style.boxShadow = '0 0 60px rgba(231, 76, 60, 0.4)'
        setTimeout(() => {
          if (panelRef.current) panelRef.current.style.boxShadow = ''
        }, 200)
      }

      onSlimeAnimation('shake')
      setInputValue('')
      showNewWord()
    }

    animateStat(wpmDisplayRef.current)
    animateStat(accDisplayRef.current)
  }

  const startGame = () => {
    setTime(selectedTime)
    setCorrectWords(0)
    setTotalAttempts(0)
    setCombo(0)
    setMaxCombo(0)
    setIsPlaying(true)
    setGameEnded(false)
    setShowResults(false)
    setInputValue('')
    setCurrentWord('Ready?')

    setTimeout(() => {
      showNewWord()
      inputRef.current?.focus()
    }, 100)

    if (timerRef.current) clearInterval(timerRef.current)

    timerRef.current = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          endGame()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const endGame = () => {
    setIsPlaying(false)
    setGameEnded(true)
    if (timerRef.current) clearInterval(timerRef.current)
    inputRef.current?.blur()
    
    const finalWpm = selectedTime > 0 ? Math.round(correctWords / (selectedTime / 60)) : 0
    const finalAccuracy = totalAttempts > 0 ? Math.round((correctWords / totalAttempts) * 100) : 100
    
    setLastWpm(finalWpm)
    setLastAccuracy(finalAccuracy)
    setShowResults(true)
    
    onGameComplete(finalWpm, finalAccuracy, correctWords)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  useEffect(() => {
    if (wordDisplayRef.current && isPlaying) {
      if(currentWord === "Ready?") return

      const container = wordDisplayRef.current
      const maxFontSize = 2.8
      container.style.fontSize = `${maxFontSize}rem`

      const padding = 20
      if (container.scrollWidth > (container.clientWidth - padding)) {
        const newFontSize = ((container.clientWidth - padding) / container.scrollWidth) * maxFontSize
        container.style.fontSize = `${Math.max(newFontSize, 1.2)}rem`
      }
    }
  }, [currentWord, isPlaying])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isPlaying) return
    if (e.code === 'Space') {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.endsWith(' ')) {
      handleSubmit()
    } else {
      setInputValue(value)
    }
  }

  const handleClick = (e: React.MouseEvent) => {
    if (isPlaying && e.target !== document.getElementById('startBtn')) {
      inputRef.current?.focus()
    }
  }

  const getTimeColor = () => {
    if (time <= 5) return 'text-red-400 animate-pulse'
    if (time <= 10) return 'text-yellow-400'
    return 'text-white'
  }

  const getComboClass = () => {
    if (combo >= 10) return 'text-orange-400 scale-110'
    if (combo >= 5) return 'text-yellow-400 scale-105'
    return 'text-slate-500'
  }

  return (
    <div
      className="game-container"
      onClick={handleClick}
    >
      <h1 className={`title animate-float ${pixelpurl.className}`}>Word Monster</h1>
      <p className="subtitle">
        {isGuest ? 'Playing as Guest' : user?.displayName ? `Welcome back, ${user.displayName}!` : 'Words Per Minute Test'}
      </p>

      {/* Time Selection */}
      <div className="flex justify-center gap-4 mb-4">
        {[15, 30, 60].map((t) => (
          <button
            key={t}
            onClick={() => {
              if (!isPlaying) {
                setSelectedTime(t)
                setTime(t)
              }
            }}
            disabled={isPlaying}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 border ${
              selectedTime === t
                ? 'bg-purple-600/80 border-purple-400 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]'
                : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700/50'
            } ${isPlaying ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {t}s
          </button>
        ))}
      </div>

      <div
        className="game-panel"
        ref={panelRef}
      >
        {/* Stats Row */}
        <div className="stats">
          <div className="stat-item">
            <div className="stat-label">Time</div>
            <div
              className={`stat-value time transition-colors duration-300 ${getTimeColor()}`}
            >
              {time}s
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-label">WPM</div>
            <div
              className="stat-value wpm"
              ref={wpmDisplayRef}
            >
              {wpm}
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Acc</div>
            <div
              className="stat-value acc"
              ref={accDisplayRef}
            >
              {accuracy}%
            </div>
          </div>
        </div>

        {/* Combo Display */}
        {isPlaying && combo > 1 && (
          <div className={`text-center mb-4 transition-all duration-300 ${getComboClass()}`}>
            <span className="text-sm font-semibold">🔥 {combo}x Combo!</span>
          </div>
        )}

        {/* Word Display */}
        <div
          className="word-display fantasy-font"
          id="wordDisplay"
          ref={wordDisplayRef}
        >
          {gameEnded ? (
            <div className="flex flex-col items-center gap-4">
              <span className="text-3xl text-slate-300 fantasy-font">Time&apos;s Up!</span>
              <div className="flex gap-6 text-xl">
                <span className="text-blue-400 font-bold">{lastWpm} WPM</span>
                <span className="text-purple-400 font-bold">{lastAccuracy}% Acc</span>
              </div>
              {maxCombo >= 5 && (
                <span className="text-orange-400 font-semibold">🔥 Best Combo: {maxCombo}x</span>
              )}
            </div>
          ) : (
            currentWord
          )}
        </div>

        {/* Input */}
        <div className="input-container">
          <input
            ref={inputRef}
            type="text"
            className="game-input"
            placeholder={isPlaying ? "Type and press Space..." : "Press Start to begin..."}
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            disabled={!isPlaying || gameEnded}
            autoComplete="off"
            spellCheck="false"
          />
        </div>

        {/* Start Button */}
        <button
          id="startBtn"
          className="start-btn"
          onClick={startGame}
        >
          {gameEnded ? 'Try Again' : isPlaying ? 'Restart' : 'Start Test'}
        </button>

        {/* Results Modal Inline */}
        {showResults && (
          <div className="mt-4 p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl border border-purple-500/30 animate-fadeIn">
            <div className="text-center">
              <p className="text-sm text-slate-400 mb-2">Game Summary</p>
              <div className="grid grid-cols-3 gap-4 mb-3">
                <div>
                  <p className="text-2xl font-bold text-blue-400">{lastWpm}</p>
                  <p className="text-xs text-slate-500">WPM</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-400">{lastAccuracy}%</p>
                  <p className="text-xs text-slate-500">Accuracy</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-400">{correctWords}</p>
                  <p className="text-xs text-slate-500">Words</p>
                </div>
              </div>
              {isGuest && (
                <p className="text-xs text-slate-500">
                  💡 Sign in to save your score and track progress!
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
