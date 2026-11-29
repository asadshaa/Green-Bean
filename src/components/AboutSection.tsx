import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Leaf, Sprout } from 'lucide-react'
import { BotanicalSprig } from './BotanicalMotifs'

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const parallaxImgRef = useRef<HTMLImageElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Masked line reveal for editorial heading & paragraphs
      gsap.fromTo(
        '.about-reveal',
        { y: 55, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      )

      // Smooth parallax between image container & photo
      gsap.fromTo(
        parallaxImgRef.current,
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      // Floating provenance badge parallax counter-drift
      gsap.fromTo(
        badgeRef.current,
        { y: 28 },
        {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#FAF8F1] text-[#183C2E] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle Botanical Background Sprig */}
      <div className="pointer-events-none absolute -right-12 top-16 w-64 opacity-25">
        <BotanicalSprig color="#A6B58B" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Editorial Photography */}
        <div className="lg:col-span-6 relative">
          <div
            ref={imageWrapRef}
            className="relative rounded-[2.2rem] overflow-hidden aspect-[4/5] shadow-[0_30px_70px_rgba(24,60,46,0.12)] border border-[#183C2E]/8 bg-[#F2EBDD]"
          >
            <img
              ref={parallaxImgRef}
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85"
              alt="Artisan pour-over coffee crafted with natural daylight and botanical details"
              loading="lazy"
              className="w-full h-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#183C2E]/35 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Coffee-Brown Provenance Card */}
          <div
            ref={badgeRef}
            className="hidden sm:flex absolute -bottom-6 -right-4 lg:-right-8 max-w-[260px] rounded-3xl bg-[#183C2E] text-[#FAF8F1] p-6 shadow-[0_24px_50px_rgba(24,60,46,0.28)] flex-col gap-2"
          >
            <div className="flex items-center gap-2 text-[#A6B58B] text-[10px] uppercase tracking-[0.22em] font-semibold">
              <Sprout className="w-3.5 h-3.5" />
              <span>Botanical Sourcing</span>
            </div>
            <p className="font-editorial text-2xl leading-snug">
              Grown under native forest canopies, never clear-cut sun.
            </p>
            <span className="text-xs text-[#F2EBDD]/70">
              100% traceable seasonal micro-lots
            </span>
          </div>
        </div>

        {/* Right Story Copy */}
        <div className="lg:col-span-6 lg:pl-6">
          <div className="about-reveal inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#456B48] font-semibold mb-5">
            <Leaf className="w-3.5 h-3.5" />
            <span>Our Story</span>
          </div>

          <h2 className="about-reveal font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.02] text-[#183C2E] mb-7">
            Rooted in Nature.
            <br />
            <span className="italic font-normal text-[#754B35]">Brewed with Love.</span>
          </h2>

          <p className="about-reveal text-base sm:text-lg text-[#183C2E]/80 leading-relaxed mb-6 font-light">
            Green &amp; Bean began with a simple belief: your daily coffee ritual should restore
            you—not rush you. We partner directly with small family estates cultivating heirloom
            coffee cherries beneath thriving biodiverse shade trees.
          </p>

          <p className="about-reveal text-base text-[#183C2E]/75 leading-relaxed mb-10 font-light">
            Back at our sunlit botanical café, we roast in small batches to preserve bright floral
            clarity and deep cacao warmth—pairing every pour with organic oat milks, ceremonial Uji
            matcha, and laminated pastries baked at dawn.
          </p>

          {/* Editorial Pillars */}
          <div className="about-reveal grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#183C2E]/12">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#754B35] font-semibold">
                01 / Direct Trade
              </span>
              <h3 className="font-editorial text-2xl text-[#183C2E] mt-1 mb-1.5">
                Living Soil Estates
              </h3>
              <p className="text-sm text-[#183C2E]/70 leading-relaxed">
                Zero synthetic pesticides and regenerative composting across every partner farm.
              </p>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#754B35] font-semibold">
                02 / Mindful Craft
              </span>
              <h3 className="font-editorial text-2xl text-[#183C2E] mt-1 mb-1.5">
                Unbleached &amp; Botanical
              </h3>
              <p className="text-sm text-[#183C2E]/70 leading-relaxed">
                House-made syrups steeped from whole vanilla pods, toasted caramel, and organic cacao.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
