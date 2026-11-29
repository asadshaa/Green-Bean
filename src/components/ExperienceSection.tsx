import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flame } from 'lucide-react'
import { EXPERIENCE_CHAPTERS } from '../data/coffeeData'
import { BotanicalSprig } from './BotanicalMotifs'

gsap.registerPlugin(ScrollTrigger)

export function ExperienceSection() {
  const [activeChapter, setActiveChapter] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-reveal',
        { y: 46, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      )

      // Scroll-controlled botanical roast progress bar
      gsap.fromTo(
        progressBarRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: true,
          },
        }
      )

      // Auto-advance chapter highlight as user scrolls through chapters on desktop
      EXPERIENCE_CHAPTERS.forEach((_, idx) => {
        ScrollTrigger.create({
          trigger: `.exp-chapter-${idx}`,
          start: 'top 58%',
          end: 'bottom 45%',
          onEnter: () => setActiveChapter(idx),
          onEnterBack: () => setActiveChapter(idx),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const current = EXPERIENCE_CHAPTERS[activeChapter]

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#2B1B12] text-[#FAF8F1] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle Coffee-Brown & Botanical Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[560px] h-[560px] rounded-full bg-[#754B35]/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#456B48]/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute right-0 top-20 w-72 opacity-15">
        <BotanicalSprig color="#A6B58B" />
      </div>

      {/* Curved Top Transition Accent */}
      <div className="mx-auto max-w-7xl px-5 sm:px-10 relative z-10">
        {/* Heading */}
        <div className="max-w-3xl mb-16 lg:mb-24">
          <div className="exp-reveal inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#A6B58B] font-semibold mb-4">
            <Flame className="w-3.5 h-3.5 text-[#F2EBDD]" />
            <span>The Coffee Experience</span>
          </div>
          <h2 className="exp-reveal font-editorial text-4xl sm:text-5xl lg:text-[4.5rem] font-medium leading-[1.0] text-[#FAF8F1] mb-6">
            Every Cup Has
            <span className="italic font-normal text-[#A6B58B]"> a Story.</span>
          </h2>
          <p className="exp-reveal text-base sm:text-lg text-[#F2EBDD]/75 font-light leading-relaxed max-w-2xl">
            From high-altitude shade canopies to slow drum roasting and mineral-balanced extraction,
            discover the quiet craft behind every Green &amp; Bean pour.
          </p>
        </div>

        {/* Split Interactive & Scroll-Driven Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Timeline Chapters */}
          <div className="lg:col-span-6 relative pl-7 sm:pl-9 space-y-10">
            {/* Vertical Botanical Track */}
            <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#FAF8F1]/12 rounded-full">
              <div
                ref={progressBarRef}
                className="w-full h-full bg-gradient-to-b from-[#A6B58B] via-[#754B35] to-[#F2EBDD] rounded-full"
              />
            </div>

            {EXPERIENCE_CHAPTERS.map((chapter, idx) => {
              const isActive = activeChapter === idx
              return (
                <div
                  key={chapter.number}
                  onClick={() => setActiveChapter(idx)}
                  className={`exp-chapter-${idx} group cursor-pointer rounded-3xl p-6 sm:p-8 transition-all duration-500 border ${
                    isActive
                      ? 'bg-[#754B35]/30 border-[#A6B58B]/40 shadow-[0_24px_50px_rgba(0,0,0,0.22)]'
                      : 'bg-transparent border-[#FAF8F1]/10 hover:border-[#FAF8F1]/25 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-[0.26em] text-[#A6B58B] font-semibold">
                      Chapter {chapter.number}
                    </span>
                    <span className="text-[11px] text-[#F2EBDD]/60">{chapter.subtitle}</span>
                  </div>

                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#FAF8F1] mb-3">
                    {chapter.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#F2EBDD]/80 leading-relaxed font-light mb-4">
                    {chapter.description}
                  </p>

                  <p className="text-xs uppercase tracking-[0.16em] text-[#A6B58B]/90 pt-3 border-t border-[#FAF8F1]/10">
                    {chapter.detail}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Right Sticky Cinematic Frame */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative rounded-[2.2rem] overflow-hidden aspect-[4/4.6] bg-[#183C2E] border border-[#FAF8F1]/15 shadow-[0_32px_80px_rgba(0,0,0,0.38)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B12]/90 via-[#2B1B12]/20 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Overlay Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 z-10">
                <span className="inline-block rounded-full bg-[#A6B58B] text-[#183C2E] px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
                  Stage {current.number}
                </span>
                <p className="font-editorial text-2xl sm:text-3xl text-[#FAF8F1] leading-snug">
                  {current.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
