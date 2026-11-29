import React, { Suspense, lazy, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, Sparkles } from 'lucide-react'
import { BotanicalSeal, BotanicalSprig } from './BotanicalMotifs'

const HeroCoffeeScene = lazy(() =>
  import('./HeroCoffeeScene').then((m) => ({ default: m.HeroCoffeeScene }))
)

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  onOpenOrder: () => void
  onNavigate: (id: string) => void
}

export function HeroSection({ onOpenOrder, onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollProgressRef = useRef<number>(0)
  const bgLeafLeftRef = useRef<HTMLDivElement>(null)
  const bgLeafRightRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Choreographed Hero Entrance Timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '.hero-stagger',
        { y: 42, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.05, stagger: 0.12, delay: 0.15 }
      ).fromTo(
        '.hero-canvas-wrap',
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.3, ease: 'power2.out' },
        0.1
      )

      // Subtle continuous botanical sway
      gsap.to(bgLeafLeftRef.current, {
        y: -14,
        rotation: 2.5,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(bgLeafRightRef.current, {
        y: 16,
        rotation: -3,
        duration: 5.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Scroll-controlled 3D cup & foreground/background parallax
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.7,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress
        },
      })

      gsap.to(copyRef.current, {
        y: -60,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '30% top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#F2EBDD] text-[#183C2E] pt-24 pb-12 lg:pt-28 lg:pb-16 flex items-center"
    >
      {/* Organic Subtle Background Shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-32 -right-24 w-[540px] h-[540px] rounded-full bg-[#A6B58B]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-36 -left-24 w-[480px] h-[480px] rounded-full bg-[#754B35]/10 blur-3xl"
          aria-hidden="true"
        />
        {/* Organic SVG arched contour */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.07]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-60 640C240 540 420 740 760 620C1100 500 1240 220 1520 280"
            stroke="#183C2E"
            strokeWidth="1.5"
          />
          <path
            d="M-80 710C260 610 470 810 810 685C1150 560 1280 300 1540 360"
            stroke="#456B48"
            strokeWidth="1"
          />
        </svg>

        {/* Swaying Botanical Silhouettes */}
        <div ref={bgLeafLeftRef} className="absolute -left-10 bottom-10 w-52 sm:w-64 opacity-45">
          <BotanicalSprig color="#456B48" />
        </div>
        <div ref={bgLeafRightRef} className="absolute -right-8 top-24 w-48 sm:w-64 opacity-40 rotate-[145deg]">
          <BotanicalSprig color="#456B48" />
        </div>
      </div>

      {/* Main Grid */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
        {/* Left Editorial Typography */}
        <div ref={copyRef} className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#183C2E]/15 bg-[#FAF8F1]/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#456B48] font-medium mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#754B35]" />
            <span>Single-Origin · Botanical Café</span>
          </div>

          <h1 className="hero-stagger font-editorial text-5xl sm:text-6xl lg:text-[5.2rem] xl:text-[5.8rem] font-medium leading-[0.95] tracking-[-0.025em] text-[#183C2E] mb-6">
            A Little Green.
            <br />
            <span className="italic font-normal text-[#456B48]">A Lot of Good.</span>
          </h1>

          <p className="hero-stagger text-base sm:text-lg text-[#183C2E]/80 max-w-md leading-relaxed mb-9 font-light">
            Freshly brewed moments, naturally better. Shade-grown specialty espresso, ceremonial Uji
            matcha, and warm morning pastries served inside a living botanical sanctuary.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenOrder}
              className="group inline-flex items-center gap-3 rounded-full bg-[#183C2E] text-[#FAF8F1] px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold shadow-[0_18px_38px_rgba(24,60,46,0.24)] hover:bg-[#456B48] transition-all duration-300 cursor-pointer"
            >
              <span>Order Now</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={() => onNavigate('#menu')}
              className="inline-flex items-center gap-2 rounded-full border border-[#183C2E]/25 bg-[#FAF8F1]/60 px-7 py-4 text-xs uppercase tracking-[0.2em] font-semibold text-[#183C2E] hover:bg-[#FAF8F1] hover:border-[#183C2E] transition-all duration-300 cursor-pointer"
            >
              <span>Explore Menu</span>
            </button>
          </div>

          {/* Editorial Micro-Stats */}
          <div className="hero-stagger mt-12 pt-7 border-t border-[#183C2E]/12 w-full max-w-md grid grid-cols-3 gap-6">
            <div>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#183C2E]">1,850m</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#754B35] mt-0.5">Shade Altitude</p>
            </div>
            <div>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#183C2E]">100%</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#754B35] mt-0.5">Organic Roast</p>
            </div>
            <div>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#183C2E]">Daily</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#754B35] mt-0.5">Small Batches</p>
            </div>
          </div>
        </div>

        {/* Right 3D Floating Coffee Cup Focal Point */}
        <div className="lg:col-span-6 order-1 lg:order-2 relative">
          <div className="hero-canvas-wrap relative h-[410px] sm:h-[500px] lg:h-[640px] w-full">
            {/* Soft warm halo behind cup */}
            <div
              className="pointer-events-none absolute inset-10 rounded-full bg-radial from-[#FAF8F1]/80 via-[#F2EBDD]/20 to-transparent blur-2xl"
              aria-hidden="true"
            />

            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full border border-[#183C2E]/15 bg-[#FAF8F1]/60 animate-pulse" />
                </div>
              }
            >
              <HeroCoffeeScene scrollProgressRef={scrollProgressRef} />
            </Suspense>

            {/* Floating Editorial Botanical Stamp */}
            <div className="pointer-events-none hidden sm:flex absolute bottom-6 right-4 lg:right-8 items-center justify-center text-[#183C2E]/70 animate-[spin_28s_linear_infinite]">
              <BotanicalSeal className="w-24 h-24" />
            </div>

            {/* Tactile Coffee Caption Chip */}
            <div className="pointer-events-none absolute bottom-5 left-2 sm:left-6 rounded-2xl bg-[#FAF8F1]/85 backdrop-blur-md border border-[#183C2E]/10 px-4 py-2.5 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#456B48] font-semibold">
                House Pour · No. 04
              </p>
              <p className="font-editorial text-lg text-[#183C2E] leading-tight">
                Stoneware Velvet Cappuccino
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Hint */}
      <button
        onClick={() => onNavigate('#about')}
        aria-label="Scroll to Our Story"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#183C2E]/60 hover:text-[#183C2E] transition-colors cursor-pointer"
      >
        <span>Scroll to Brew</span>
        <span className="w-px h-7 bg-gradient-to-b from-[#183C2E]/50 to-transparent" />
      </button>
    </section>
  )
}
