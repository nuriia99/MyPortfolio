'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { AiFillCloseCircle } from 'react-icons/ai'
import { BsChevronCompactLeft, BsChevronCompactRight } from 'react-icons/bs'
import { RxDotFilled } from 'react-icons/rx'
import tfg1 from '../../public/tfg1.png'
import tfg2 from '../../public/tfg2.png'
import tfg3 from '../../public/tfg3.png'
import tfg4 from '../../public/tfg4.png'
import tfg5 from '../../public/tfg5.png'

const slides = [tfg1, tfg2, tfg3, tfg4, tfg5]

export function Carousel({ onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const closeButtonRef = useRef(null)

  const prevSlide = useCallback(() => {
    setCurrentIndex((index) => (index === 0 ? slides.length - 1 : index - 1))
  }, [])

  const nextSlide = useCallback(() => {
    setCurrentIndex((index) => (index === slides.length - 1 ? 0 : index + 1))
  }, [])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') prevSlide()
      if (event.key === 'ArrowRight') nextSlide()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [nextSlide, onClose, prevSlide])

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="TFG project gallery"
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex h-full max-h-[90vh] w-full max-w-6xl flex-col rounded-2xl bg-zinc-900/95 p-4 shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-300">
            TFG gallery
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="rounded-full p-2 text-2xl text-white transition hover:bg-white/10"
          >
            <AiFillCloseCircle aria-hidden="true" />
          </button>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl bg-black/30">
          <Image
            key={slides[currentIndex]}
            src={slides[currentIndex]}
            alt={`TFG application screenshot ${currentIndex + 1} of ${slides.length}`}
            fill
            sizes="(min-width: 1280px) 1120px, 95vw"
            className="object-contain"
          />
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous screenshot"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white transition hover:bg-black/70"
          >
            <BsChevronCompactLeft size={30} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next screenshot"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white transition hover:bg-black/70"
          >
            <BsChevronCompactRight size={30} aria-hidden="true" />
          </button>
        </div>

        <div className="flex justify-center gap-1 pt-3">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to screenshot ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : undefined}
              className={`rounded-full p-1 transition ${
                index === currentIndex ? 'text-red-400' : 'text-zinc-500 hover:text-white'
              }`}
            >
              <RxDotFilled size={22} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
