'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FloatingPetals } from '@/components/floating-petals'
import { Great_Vibes } from 'next/font/google'

// Import the specific font to match the screenshot
const greatVibes = Great_Vibes({ 
  weight: '400', 
  subsets: ['latin'] 
})

export default function PickRose() {
  const router = useRouter()

  const [correctRose] = useState(() => Math.floor(Math.random() * 3) + 1)
  const [selectedRose, setSelectedRose] = useState<number | null>(null)

  const handleRoseClick = (roseId: number) => {
    setSelectedRose(roseId)

    if (roseId === correctRose) {
      setTimeout(() => {
        router.push('/love-letter')
      }, 800)
    }
  }

  return (
    <div className="min-h-screen bg-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-pink-100 to-pink-300 opacity-80" />
      
      <FloatingPetals />

      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 max-w-lg w-full text-center relative z-10 border border-pink-100">
        
        {/* Updated Header: Specific font, color, shadow, and one line */}
        <h1 className={`${greatVibes.className} text-5xl md:text-7xl text-[#D4145A] mb-8 drop-shadow-md whitespace-nowrap`}>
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
              className={`text-6xl transition-all duration-300 transform hover:scale-125 hover:-translate-y-2 ${
                selectedRose === rose ? 'scale-125 rotate-12' : ''
              }`}
            >
              🌹
            </button>
          ))}
        </div>

        {/* Feedback Messages */}
        <div className="h-8"> {/* Fixed height to prevent layout jump */}
          {selectedRose && selectedRose !== correctRose && (
            <p className="text-pink-500 animate-pulse font-medium">
              Not this one… try another rose 🌸
            </p>
          )}

          {selectedRose === correctRose && (
            <p className="text-[#D4145A] font-bold animate-bounce">
              You found the right one! ❤️
            </p>
          )}
        </div>
      </div>
    </div>
  )
}