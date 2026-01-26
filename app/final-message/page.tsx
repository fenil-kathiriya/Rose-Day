'use client'

import Link from 'next/link'
import { FloatingPetals } from '@/components/floating-petals'

export default function FinalMessage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingPetals />
      
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full text-center relative z-10">
        <h1 className="text-6xl md:text-7xl font-serif font-bold text-red-600 mb-10" style={{ fontStyle: 'italic' }}>
          I Love You
        </h1>

        <div className="mb-10 flex justify-center">
          <div className="text-8xl animate-pulse">🐱</div>
        </div>

        <p className="text-lg text-gray-800 mb-4 leading-relaxed font-light">
          Thank you for being my constant bloom.
        </p>

        <p className="text-lg text-gray-800 mb-12 leading-relaxed font-light">
          Wishing you a day as beautiful as your smile.
        </p>

        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Happy Rose Day Once Again
        </Link>
      </div>
    </div>
  )
}
