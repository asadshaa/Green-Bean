import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Signature cinematic coffee-themed scroll transition between
 * the light Off-White/Cream About section and the Deep Forest Green Menu section.
 */
export function CoffeeTransition() {
  const containerRef = useRef<HTMLDivElement>(null)
  const wavePathRef = useRef<SVGPathElement>(null)
  const cremaPathRef = useRef<SVGPathElement>(null)
  const beanTrackRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 90%',
          end: 'bottom 20%',
          scrub: 0.9,
        },
      })

      // Morph organic crema & forest waves smoothly as user scrolls through
      tl.fromTo(
        wavePathRef.current,
        {
          attr: {
            d: 'M0,180 C320,180 540,180 720,180 C960,180 1180,180 1440,180 L1440,240 L0,240 Z',
          },
        },
        {
          attr: {
            d: 'M0,96 C340,12 520,175 760,92 C1020,4 1240,148 1440,56 L1440,240 L0,240 Z',
          },
          ease: 'none',
        },
        0
      )

      tl.fromTo(
        cremaPathRef.current,
        {
          attr: {
            d: 'M0,192 C360,192 540,192 720,192 C960,192 1200,192 1440,192 L1440,240 L0,240 Z',
          },
        },
        {
          attr: {
            d: 'M0,125 C310,48 560,188 790,115 C1040,38 1240,162 1440,88 L1440,240 L0,240 Z',
          },
          ease: 'none',
        },
        0
      )

      // Coffee beans & botanical leaves sweep along a diagonal arc
      tl.fromTo(
        beanTrackRef.current,
        { xPercent: -12, y: 24, rotate: -6 },
        { xPercent: 12, y: -24, rotate: 8, ease: 'none' },
        0
      )

      tl.fromTo(
        textRef.current,
        { opacity: 0.2, y: 24 },
        { opacity: 1, y: -8, ease: 'none' },
        0
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#FAF8F1] pt-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Floating Bean & Leaf Cascade */}
      <div
        ref={beanTrackRef}
        className="relative z-10 mx-auto max-w-6xl px-6 flex items-center justify-between py-6 opacity-90"
      >
        {/* Stylized Roasted Bean SVG */}
        <svg className="w-10 h-10 sm:w-12 sm:h-12 text-[#754B35] rotate-[-24deg]" viewBox="0 0 48 48" fill="none">
          <ellipse cx="24" cy="24" rx="13" ry="18" fill="currentColor" />
          <path d="M23 7C26 16 21 30 25 41" stroke="#FAF8F1" strokeWidth="2.2" strokeLinecap="round" />
        </svg>

        {/* Botanical Leaf */}
        <svg className="w-9 h-9 sm:w-11 sm:h-11 text-[#456B48] rotate-12 hidden sm:block" viewBox="0 0 48 48" fill="none">
          <path d="M10 38C10 20 22 10 40 10C40 28 28 38 10 38Z" fill="currentColor" fillOpacity="0.88" />
          <path d="M10 38L36 14" stroke="#FAF8F1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>

        {/* Center Transition Whisper */}
        <div ref={textRef} className="text-center px-4">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#754B35] font-semibold block">
            Slow Roasted · Freshly Pulled
          </span>
        </div>

        {/* Botanical Sage Leaf */}
        <svg className="w-9 h-9 sm:w-11 sm:h-11 text-[#A6B58B] -rotate-45 hidden sm:block" viewBox="0 0 48 48" fill="none">
          <path d="M10 38C10 20 22 10 40 10C40 28 28 38 10 38Z" fill="currentColor" />
          <path d="M10 38L36 14" stroke="#183C2E" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {/* Stylized Roasted Bean SVG */}
        <svg className="w-11 h-11 sm:w-13 sm:h-13 text-[#754B35] rotate-[32deg]" viewBox="0 0 48 48" fill="none">
          <ellipse cx="24" cy="24" rx="13" ry="18" fill="currentColor" />
          <path d="M23 7C26 16 21 30 25 41" stroke="#FAF8F1" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Layered Organic Espresso Crema + Forest Wave */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="w-full h-24 sm:h-36 lg:h-44 block -mb-px"
      >
        {/* Warm Coffee Crema Rim */}
        <path
          ref={wavePathRef}
          d="M0,180 C320,180 540,180 720,180 C960,180 1180,180 1440,180 L1440,240 L0,240 Z"
          fill="#754B35"
          fillOpacity="0.22"
        />
        {/* Deep Forest Green Wave */}
        <path
          ref={cremaPathRef}
          d="M0,192 C360,192 540,192 720,192 C960,192 1200,192 1440,192 L1440,240 L0,240 Z"
          fill="#183C2E"
        />
      </svg>
    </div>
  )
}
