'use client'

import { useEffect, useState } from 'react'

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
}

export function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const newPetals = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 2,
    }))
    setPetals(newPetals)
  }, [])

  return (
    <>
      <style>{`
        @keyframes float-down {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .petal {
          animation: float-down linear forwards;
          position: fixed;
          pointer-events: none;
        }
      `}</style>
      
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal text-2xl"
          style={{
            left: `${petal.left}%`,
            top: '-20px',
            animation: `float-down ${petal.duration}s linear ${petal.delay}s forwards infinite`,
          }}
        >
          🌹
        </div>
      ))}
    </>
  )
}
