'use client'

import { useEffect, useState } from 'react'

export default function Background() {
  const [runes, setRunes] = useState<Array<{ char: string; left: string; top: string; delay: string; size: string }>>([])
  const [particles, setParticles] = useState<Array<{ left: string; top: string; delay: string; duration: string }>>([])

  useEffect(() => {
    const runeChars = 'ᚠᚨᚲᚹᚺᚾᛇᛊᛒᛖᛚᛟ'
    const newRunes = Array.from({ length: 10 }, () => ({
      char: runeChars[Math.floor(Math.random() * runeChars.length)],
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      size: `${Math.random() * 15 + 15}px`,
    }))
    setRunes(newRunes)

    const newParticles = Array.from({ length: 15 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 6}s`,
      duration: `${Math.random() * 4 + 4}s`,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <>
      <div className="dungeon-bg" />
      <div className="stone-wall" />
      <div className="mist" />
      
      <div className="runes-container">
        {runes.map((rune, index) => (
          <div
            key={index}
            className="rune"
            style={{
              left: rune.left,
              top: rune.top,
              animationDelay: rune.delay,
              fontSize: rune.size,
            }}
          >
            {rune.char}
          </div>
        ))}
      </div>

      <div className="particles">
        {particles.map((particle, index) => (
          <div
            key={index}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div className="torch torch-left">
        <div className="torch-light" />
        <div className="flame" />
      </div>
      <div className="torch torch-right">
        <div className="torch-light" />
        <div className="flame" />
      </div>
    </>
  )
}