'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FloatingPetals } from '@/components/floating-petals'
import { Great_Vibes } from 'next/font/google'

const greatVibes = Great_Vibes({ 
  weight: '400', 
  subsets: ['latin'] 
})

export default function Memories() {
  const memories = [
    { id: 1, src: 'https://res.cloudinary.com/dgm1wsmfm/image/upload/v1770438080/IMG_3310_t7wygk.jpg', alt: 'Memory 1', rotate: '-rotate-3' },
    { id: 2, src: 'https://res.cloudinary.com/dgm1wsmfm/image/upload/v1770437640/IMG_3313_csxafm.jpg', alt: 'Memory 2', rotate: 'rotate-2' },
    { id: 3, src: 'https://res.cloudinary.com/dgm1wsmfm/image/upload/v1770437640/IMG_3312_mdxoht.jpg', alt: 'Memory 3', rotate: '-rotate-2' },
    { id: 4, src: 'https://res.cloudinary.com/dgm1wsmfm/image/upload/v1770437861/IMG_0185_nr0wie_mtwdxl.jpg', alt: 'Memory 4', rotate: '-rotate-3' },
    { id: 5, src: 'https://res.cloudinary.com/dgm1wsmfm/image/upload/v1770437904/IMG_3314_gnjdyw.jpg', alt: 'Memory 5', rotate: 'rotate-1' },
    { id: 6, src: 'https://res.cloudinary.com/dgm1wsmfm/image/upload/v1770438162/08_twaj4h.jpg', alt: 'Memory 6', rotate: 'rotate-6' },
  ]

  return (
    <div className="min-h-screen bg-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-pink-100 to-pink-300 opacity-80" />
      <FloatingPetals />
      
      <div className="bg-pink-50/80 backdrop-blur-sm rounded-[2rem] shadow-2xl p-6 md:p-10 max-w-2xl w-full relative z-10 border border-pink-100">
        
        <h1 className={`${greatVibes.className} text-5xl md:text-6xl text-[#D4145A] mb-8 text-center drop-shadow-sm`}>
          Our Love Moments
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 px-2">
          {memories.map((memory) => (
            <div 
              key={memory.id} 
              className={`transform ${memory.rotate} hover:rotate-0 transition-all duration-300 hover:scale-110 hover:z-20`}
            >
              <div className="bg-white p-2 shadow-md rounded-xl">
                <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
                  <Image
                    src={memory.src}
                    alt={memory.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                    priority={memory.id <= 3} // Priority load for top images
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-2">
          <Link
            href="/pick-rose"
            className="inline-block bg-[#D61F4D] hover:bg-[#b0163b] text-white text-base font-bold py-2 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            Pick a Gift
          </Link>
        </div>
      </div>
    </div>
  )
}