'use client'

import Link from 'next/link'
import { FloatingPetals } from '@/components/floating-petals'
import { Great_Vibes } from 'next/font/google'

const greatVibes = Great_Vibes({ 
  weight: '400', 
  subsets: ['latin'] 
})

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFE0E6] flex items-center justify-center p-4 relative">
      
      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-pink-100/50 pointer-events-none" />
      
      <FloatingPetals />

      {/* Main Card Container 
          - Mobile: w-[95%] (Super wide on phone to fit text)
          - Desktop: max-w-2xl (Restrained width for elegance)
          - Padding: p-5 (Mobile) -> p-12 (Desktop)
      */}
      <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] shadow-xl p-5 md:p-12 w-[95%] max-w-lg md:max-w-2xl text-center relative z-10 border border-white/50">
        
        {/* TITLE FIX:
            - text-[8vw]: On mobile, size is 8% of screen width (ALWAYS fits 1 line)
            - md:text-7xl: On desktop, fixed large size
            - leading-tight: Prevents vertical cutting
        */}
        <h1
          className={`${greatVibes.className} text-[8vw] md:text-6xl text-[#D4145A] mb-6 md:mb-10 drop-shadow-sm whitespace-nowrap leading-tight`}
        >
          Happy Rose Day Baby
        </h1>

        {/* IMAGE FIX:
            - Mobile: w-48 (Large enough to be cute)
            - Desktop: w-64 (Big and clear)
            - Margin: mb-6 to separate from text
        */}
      <div className="mb-6 md:mb-12 flex justify-center w-full">
  <img
    src="https://media.tenor.com/cWxQfZWoJmgAAAAm/hey-baby.webp"
    alt="Cute Baby with Rose"
    /* Adjusted classes below: w-24 and h-24 for small, md:w-32 for medium screens */
    className="w-24 h-24 md:w-32 md:h-32 object-contain hover:scale-110 transition-transform duration-300" 
  />
</div>

        {/* TEXT SECTION:
            - Mobile: text-lg (Readable)
            - Desktop: text-2xl (Elegant)
        */}
        <p className="text-lg md:text-xl text-[#7a1e3d] mb-8 leading-relaxed font-medium">
          A rose for the person who makes my world
          <br />
          more beautiful just by being in it 🌹
          <span className="inline-block w-[2px] h-5 md:h-8 ml-1 bg-[#D4145A] animate-pulse align-middle"></span>
        </p>

        {/* BUTTON SECTION */}
        <div className="flex justify-center mb-2">
          <Link
            href="/memories"
            className="inline-block bg-[#D4145A] hover:bg-[#b0104b] text-white text-base md:text-xl font-bold py-3.5 px-10 md:px-14 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Open Memories
          </Link>
        </div>
      </div>
    </div>
  )
}