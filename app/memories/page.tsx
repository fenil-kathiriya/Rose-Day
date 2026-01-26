'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FloatingPetals } from '@/components/floating-petals'

export default function Memories() {
  const memories = [
    { id: 1, src: '/images/memories/fs1.jpg', alt: 'Memory 1' },
    { id: 2, src: '/images/memories/fs2.jpg', alt: 'Memory 2' },
    { id: 3, src: '/images/memories/fs3.jpg', alt: 'Memory 3' },
    { id: 4, src: '/images/memories/fs4.jpg', alt: 'Memory 4' },
    { id: 5, src: '/images/memories/fs5.jpg', alt: 'Memory 5' },
    { id: 6, src: '/images/memories/fs6.jpg', alt: 'Memory 6' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-pink-200 flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingPetals />
      
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full relative z-10">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-red-600 mb-12 text-center" style={{ fontStyle: 'italic' }}>
          Our Love Moments
        </h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {memories.map((memory) => (
            <div key={memory.id} className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <Image
                src={memory.src}
                alt={memory.alt}
                width={300}
                height={300}
                className="w-full h-32 md:h-40 object-cover"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            href="/pick-rose"
            className="inline-block bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Pick a Gift
          </Link>
        </div>
      </div>
    </div>
  )
}
