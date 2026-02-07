'use client'

import Link from 'next/link'
import { FloatingPetals } from '@/components/floating-petals'
import { Great_Vibes, Dancing_Script } from 'next/font/google'

// Title Font
const greatVibes = Great_Vibes({ 
  weight: '400', 
  subsets: ['latin'] 
})

// Body Font
const dancingScript = Dancing_Script({ 
  weight: ['400', '700'], 
  subsets: ['latin'] 
})

export default function LoveLetter() {
  return (
    <div className="min-h-screen bg-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-pink-100 to-pink-300 opacity-80" />
      
      <FloatingPetals />
      
      {/* CARD CONTAINER: 
          - max-w-lg: Keeps it compact/small
          - p-6 md:p-10: Smaller padding on mobile, comfortable on desktop
          - bg-white/50: Frosted glass effect
      */}
      <div className="bg-white/50 backdrop-blur-md rounded-[2rem] shadow-xl p-6 md:p-10 max-w-lg w-full relative z-10 border border-white/60">
        
        {/* Title: 
            - text-5xl on mobile, text-6xl on desktop
        */}
        <h1 className={`${greatVibes.className} text-5xl md:text-6xl text-[#D4145A] mb-6 text-center drop-shadow-sm`}>
          From My Heart
        </h1>

        {/* PAPER CONTAINER: 
            - Compact padding 
        */}
        <div className="bg-[#fffcf0] border border-[#E5D4B3] rounded-lg p-6 mb-8 shadow-md relative overflow-hidden">
          
          {/* Paper Lines (Adjusted to 28px for a smaller, tighter look) */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(transparent 27px, #d1c4a540 28px)',
              backgroundSize: '100% 28px',
              marginTop: '6px' 
            }}
          />

          {/* Letter Text:
              - leading-[28px]: Matches the background lines perfectly
              - text-xl: Good for mobile reading
              - md:text-2xl: Slightly larger on desktop
          */}
          <div className={`${dancingScript.className} text-xl md:text-2xl text-[#4a4a4a] relative z-10 leading-[28px] tracking-wide`}>
            <p className="mb-7 font-bold text-[#D4145A]">
              My Dearest Suhu,
            </p>
            
            <p className="mb-7">
              Just like a rose, your love fills my life with fragrance and color. On this special day, I want to tell you that you are my most precious treasure.
            </p>
            
            <p className="mb-7">
              I promise to keep our love blooming forever.
            </p>
            
            <p className="font-bold text-[#D4145A] text-right mt-2">
              Always Yours ❤️
            </p>
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-center">
          <Link
            href="/final-message"
            className="inline-block bg-[#C2185B] hover:bg-[#9d1348] text-white text-base md:text-lg font-bold py-3 px-8 md:px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            One Final Note
          </Link>
        </div>
      </div>
    </div>
  )
}