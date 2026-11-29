import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sun } from 'lucide-react'
import { SPACE_GALLERY } from '../data/coffeeData'

gsap.registerPlugin(ScrollTrigger)

export function SpaceSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.space-reveal',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      )

      // Differential parallax on desktop asymmetrical gallery cards
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        SPACE_GALLERY.forEach((photo) => {
          gsap.to(`.space-card-${photo.id}`, {
            y: photo.parallaxSpeed,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="space"
      ref={sectionRef}
      className="relative bg-[#F2EBDD] text-[#183C2E] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <div className="space-reveal inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#456B48] font-semibold mb-4">
              <Sun className="w-3.5 h-3.5 text-[#754B35]" />
              <span>Our Space</span>
            </div>
            <h2 className="space-reveal font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.02] text-[#183C2E]">
              Sunlight, Living Plants
              <br />
              <span className="italic font-normal text-[#456B48]">&amp; Warm Timber.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="space-reveal text-sm sm:text-base text-[#183C2E]/80 leading-relaxed font-light">
              Designed with handcrafted walnut tables, fluted forest-green tilework, lush indoor
              fiddle-leaf figs, and airy corners made for slow mornings and unhurried conversation.
            </p>
          </div>
        </div>

        {/* Asymmetrical Editorial Photo Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Column 1 */}
          <div className="md:col-span-5 flex flex-col gap-7 lg:gap-9">
            {[SPACE_GALLERY[0], SPACE_GALLERY[2]].map((item) => (
              <figure
                key={item.id}
                className={`space-card-${item.id} group relative rounded-[2rem] overflow-hidden bg-[#FAF8F1] border border-[#183C2E]/10 shadow-[0_24px_60px_rgba(24,60,46,0.1)]`}
              >
                <div className={`relative ${item.aspectClass} overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#183C2E]/75 via-[#183C2E]/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <span className="absolute top-5 left-5 rounded-full bg-[#FAF8F1]/90 backdrop-blur-sm px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#183C2E]">
                    {item.tag}
                  </span>

                  <figcaption className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-[#FAF8F1]">
                    <h3 className="font-editorial text-2xl sm:text-3xl mb-1.5">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#F2EBDD]/85 font-light leading-relaxed">
                      {item.caption}
                    </p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          {/* Column 2 (Offset downward on desktop for asymmetrical editorial rhythm) */}
          <div className="md:col-span-7 md:mt-16 flex flex-col gap-7 lg:gap-9">
            {[SPACE_GALLERY[1], SPACE_GALLERY[3]].map((item) => (
              <figure
                key={item.id}
                className={`space-card-${item.id} group relative rounded-[2rem] overflow-hidden bg-[#FAF8F1] border border-[#183C2E]/10 shadow-[0_24px_60px_rgba(24,60,46,0.1)]`}
              >
                <div className={`relative ${item.aspectClass} overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#183C2E]/75 via-[#183C2E]/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <span className="absolute top-5 left-5 rounded-full bg-[#FAF8F1]/90 backdrop-blur-sm px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#183C2E]">
                    {item.tag}
                  </span>

                  <figcaption className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-[#FAF8F1]">
                    <h3 className="font-editorial text-2xl sm:text-3xl mb-1.5">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#F2EBDD]/85 font-light leading-relaxed max-w-lg">
                      {item.caption}
                    </p>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
