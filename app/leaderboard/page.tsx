'use client'

import { useState, useEffect } from 'react'
import { collection, query, orderBy, limit, getDocs, Timestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase-init'
import { pixelpurl } from '../fonts'
import Link from 'next/link'

interface Score {
  id: string
  userId: string
  name: string
  wpm: number
  accuracy: number
  wordCount: number
  timestamp: Timestamp
  gameMode: string
}

export default function LeaderboardPage() {
  const [scores, setScores] = useState<Score[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'daily' | 'weekly' | 'alltime'>('alltime')

  useEffect(() => {
    fetchScores()
  }, [filter])

  const fetchScores = async () => {
    setLoading(true)
    try {
      const q = query(
        collection(db, 'scores'),
        orderBy('wpm', 'desc'),
        limit(100)
      )
      const querySnapshot = await getDocs(q)
      
      const now = Date.now()
      const dayMs = 24 * 60 * 60 * 1000
      
      let filteredScores: Score[] = []
      
      querySnapshot.forEach((doc) => {
        const data = doc.data()
        const score: Score = {
          id: doc.id,
          ...data
        } as Score
        
        const scoreTime = score.timestamp?.toMillis?.() || 0
        
        if (filter === 'daily' && now - scoreTime < dayMs) {
          filteredScores.push(score)
        } else if (filter === 'weekly' && now - scoreTime < 7 * dayMs) {
          filteredScores.push(score)
        } else if (filter === 'alltime') {
          filteredScores.push(score)
        }
      })

      setScores(filteredScores.slice(0, 50))
    } catch (error) {
      console.error('Error fetching scores:', error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (index: number) => {
    if (index === 0) return '👑'
    if (index === 1) return '🥈'
    if (index === 2) return '🥉'
    return `#${index + 1}`
  }

  const getRankStyle = (index: number) => {
    if (index === 0) return 'from-yellow-500/20 to-amber-500/20 border-yellow-500/50'
    if (index === 1) return 'from-slate-400/20 to-gray-500/20 border-slate-400/50'
    if (index === 2) return 'from-amber-700/20 to-orange-700/20 border-amber-700/50'
    return 'from-white/5 to-white/0 border-white/10'
  }

  return (
    <div className="min-h-screen py-8 px-4">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-4xl md:text-5xl font-bold text-white mb-2 ${pixelpurl.className}`}>
              Leaderboard
            </h1>
            <p className="text-slate-400">Compete with typists around the world</p>
          </div>
          <Link
            href="/"
            className="px-4 py-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            ← Back to Game
          </Link>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex gap-2 p-1 bg-white/5 rounded-xl inline-flex">
          {(['daily', 'weekly', 'alltime'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === f
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/50'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {f === 'daily' ? 'Today' : f === 'weekly' ? 'This Week' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="max-w-4xl mx-auto">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        ) : scores.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-white mb-2">No Scores Yet</h3>
            <p className="text-slate-400 mb-4">Be the first to set a record!</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-semibold transition-colors"
            >
              Play Now
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-4 py-3 text-sm text-slate-400 border-b border-white/10">
              <div className="col-span-2">Rank</div>
              <div className="col-span-4">Player</div>
              <div className="col-span-2 text-center">WPM</div>
              <div className="col-span-2 text-center">Accuracy</div>
              <div className="col-span-2 text-center">Words</div>
            </div>

            {/* Scores */}
            {scores.map((score, index) => (
              <div
                key={score.id}
                className={`grid grid-cols-12 gap-4 px-4 py-4 rounded-xl border transition-all duration-200 hover:scale-[1.01] bg-gradient-to-r ${getRankStyle(index)}`}
              >
                <div className="col-span-2 flex items-center">
                  <span className="text-2xl">{getRankIcon(index)}</span>
                </div>
                <div className="col-span-4 flex items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                      {score.name[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{score.name}</p>
                      <p className="text-xs text-slate-400">
                        {score.timestamp?.toDate?.().toLocaleDateString() || 'Unknown'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-center">
                  <span className="text-xl font-bold text-purple-400">{score.wpm}</span>
                </div>
                <div className="col-span-2 flex items-center justify-center">
                  <span className={`text-lg font-semibold ${
                    score.accuracy >= 95 ? 'text-green-400' :
                    score.accuracy >= 80 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {score.accuracy}%
                  </span>
                </div>
                <div className="col-span-2 flex items-center justify-center">
                  <span className="text-slate-300">{score.wordCount}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
