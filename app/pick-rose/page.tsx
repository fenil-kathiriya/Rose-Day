'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FloatingPetals } from '@/components/floating-petals'

export default function PickRose() {
  const router = useRouter()

  // Pick one correct rose
  const [correctRose] = useState(() => Math.floor(Math.random() * 3) + 1)
  const [selectedRose, setSelectedRose] = useState<number | null>(null)

  const handleRoseClick = (roseId: number) => {
    setSelectedRose(roseId)

    // If correct rose → do what Continue used to do
    if (roseId === correctRose) {
      setTimeout(() => {
        router.push('/love-letter')
      }, 800) // small delay for smooth feel
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingPetals />

      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-red-600 mb-6 italic">
          Pick a Rose
        </h1>

        <p className="text-lg text-gray-700 mb-10 font-light">
          One of these roses holds a secret message...
        </p>

        <div className="flex justify-center gap-8 mb-10">
          {[1, 2, 3].map((rose) => (
            <button
              key={rose}
              onClick={() => handleRoseClick(rose)}
              className={`text-6xl transition-all duration-300 transform hover:scale-110 ${
                selectedRose === rose ? 'scale-125' : ''
              }`}
            >
              🌹
            </button>
          ))}
        </div>

        {/* Feedback */}
        {selectedRose && selectedRose !== correctRose && (
          <p className="text-sm text-gray-400 animate-fade-in">
            Not this one… try another rose 🌸
          </p>
        )}

        {selectedRose === correctRose && (
          <p className="text-sm text-red-500 animate-fade-in">
            🌹 You found the right one…
          </p>
        )}

        {!selectedRose && (
          <div className="text-sm text-gray-400">
            Click a rose to reveal the message
          </div>
        )}
      </div>
    </div>
  )
}
