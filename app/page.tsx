'use client'

import Link from 'next/link'
import { FloatingPetals } from '@/components/floating-petals'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingPetals />
      
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full text-center relative z-10 backdrop-blur-sm">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-red-600 mb-8" style={{ fontStyle: 'italic' }}>
          Happy Rose Day Baby
        </h1>
        
        <div className="mb-8 flex justify-center">
          <div className="text-6xl">🌹</div>
        </div>

        <p className="text-lg text-gray-800 mb-8 leading-relaxed font-light">
          A rose for the person who makes my world
          <br />
          more beautiful just by being in it
        </p>

        <Link
          href="/memories"
          className="inline-block bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Open Memories
        </Link>
      </div>
    </div>
  )
}
