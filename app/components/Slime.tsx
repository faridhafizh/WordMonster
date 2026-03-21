'use client'

import { useEffect, useState } from 'react'

interface SlimeProps {
  animation: 'idle' | 'jump' | 'shake'
}

export default function Slime({ animation }: SlimeProps) {
  const [slimeClass, setSlimeClass] = useState('')

  useEffect(() => {
    if (animation === 'idle') {
      setSlimeClass('')
    } else {
      setSlimeClass(animation)
      const timeout = setTimeout(() => {
        setSlimeClass('')
      }, 500)
      return () => clearTimeout(timeout)
    }
  }, [animation])

  return (
    <div className="slime-container">
      <div className={`slime ${slimeClass}`}>
        <style jsx>{`
          .slime-container {
            position: fixed;
            bottom: 80px;
            right: 5%;
            width: 120px;
            height: 100px;
            display: flex;
            justify-content: center;
            align-items: flex-end;
            z-index: 10;
            pointer-events: none;
          }

          .slime {
            position: relative;
            width: 80px;
            height: 60px;
            background: linear-gradient(
              180deg,
              #7ec850 0%,
              #5a9f3a 50%,
              #3d7a24 100%
            );
            border-radius: 50% 50% 45% 45%;
            box-shadow:
              inset -10px -5px 20px rgba(0, 0, 0, 0.3),
              inset 10px 5px 20px rgba(255, 255, 255, 0.3),
              0 0 20px rgba(126, 200, 80, 0.4);
            animation: slimeBreathe 2s ease-in-out infinite;
            transform-origin: center bottom;
          }

          .slime::before,
          .slime::after {
            content: '';
            position: absolute;
            top: 18px;
            width: 12px;
            height: 16px;
            background: #1a1a2e;
            border-radius: 50%;
            animation: blink 4s ease-in-out infinite;
          }

          .slime::before {
            left: 20px;
          }

          .slime::after {
            right: 20px;
          }

          .slime::after {
            animation-delay: 0.1s;
          }

          /* Shine effect */
          .slime .shine {
            position: absolute;
            top: 8px;
            left: 50%;
            transform: translateX(-50%);
            width: 40px;
            height: 20px;
            background: rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            filter: blur(2px);
          }

          /* Jump animation */
          .slime.jump {
            animation: slimeJump 0.5s ease;
          }

          /* Shake animation */
          .slime.shake {
            animation: slimeShake 0.4s ease;
            background: linear-gradient(
              180deg,
              #e76e6e 0%,
              #c94a4a 50%,
              #9f3a3a 100%
            );
            box-shadow:
              inset -10px -5px 20px rgba(0, 0, 0, 0.3),
              inset 10px 5px 20px rgba(255, 255, 255, 0.3),
              0 0 20px rgba(231, 76, 60, 0.4);
          }

          @keyframes blink {
            0%, 96%, 100% { transform: scaleY(1); }
            98% { transform: scaleY(0.1); }
          }

          @keyframes slimeBreathe {
            0%, 100% { 
              transform: scaleY(1) scaleX(1) translateY(0); 
            }
            50% { 
              transform: scaleY(0.95) scaleX(1.05) translateY(-3px); 
            }
          }

          @keyframes slimeJump {
            0% { transform: scaleY(1) scaleX(1); }
            30% { transform: scaleY(0.7) scaleX(1.2); }
            50% { transform: scaleY(1.2) scaleX(0.8) translateY(-20px); }
            100% { transform: scaleY(1) scaleX(1) translateY(0); }
          }

          @keyframes slimeShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-8px); }
            75% { transform: translateX(8px); }
          }

          @media (max-width: 768px) {
            .slime-container {
              right: 2%;
              bottom: 60px;
              transform: scale(0.8);
            }
          }
        `}
        </style>
        <div className="shine" />
      </div>
    </div>
  )
}
