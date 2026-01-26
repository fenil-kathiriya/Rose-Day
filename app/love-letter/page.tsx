'use client'

import Link from 'next/link'
import { FloatingPetals } from '@/components/floating-petals'

export default function LoveLetter() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingPetals />
      
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full relative z-10">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-red-600 mb-10 text-center" style={{ fontStyle: 'italic' }}>
          From My Heart
        </h1>

        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-8 mb-8 font-cursive text-gray-800 min-h-96">
          <p className="text-lg mb-6" style={{ fontFamily: 'cursive' }}>
            My Dearest,
          </p>
          
          <p className="text-base mb-6 leading-relaxed" style={{ fontFamily: 'cursive' }}>
            Just like a rose, your love fills my life with fragrance and color. On this special day, I want to tell you that you are my most precious treasure.
          </p>
          
          <p className="text-base mb-6 leading-relaxed" style={{ fontFamily: 'cursive' }}>
            I promise to keep our love blooming forever.
          </p>
          
          <p className="text-lg" style={{ fontFamily: 'cursive' }}>
            Always Yours ❤️
          </p>
        </div>

        <div className="flex justify-center">
          <Link
            href="/final-message"
            className="inline-block bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            One Final Note
          </Link>
        </div>
      </div>
    </div>
  )
}
