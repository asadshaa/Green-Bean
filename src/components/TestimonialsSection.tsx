import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/coffeeData'

export function TestimonialsSection() {
  const [index, setIndex] = useState(0)

  const handlePrev = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const handleNext = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length)

  const current = TESTIMONIALS[index]

  return (
    <section
      id="testimonials"
      className="relative bg-[#FAF8F1] text-[#183C2E] py-24 sm:py-32 overflow-hidden border-t border-[#183C2E]/8"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.26em] text-[#456B48] font-semibold block mb-3">
            Community Notes
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#183C2E]">
            Loved by <span className="italic font-normal text-[#754B35]">Morning Ritualists</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative rounded-[2.4rem] bg-[#F2EBDD] border border-[#183C2E]/10 p-8 sm:p-14 shadow-[0_24px_60px_rgba(24,60,46,0.07)]">
          <Quote className="w-10 h-10 text-[#A6B58B] mb-6" />

          <div className="min-h-[190px] sm:min-h-[160px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                {/* Stars */}
                <div className="flex items-center gap-1.5 mb-5" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#754B35] text-[#754B35]" />
                  ))}
                </div>

                <blockquote className="font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.28] text-[#183C2E] mb-8">
                  “{current.quote}”
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#183C2E]/12">
                  <div>
                    <p className="font-semibold text-base text-[#183C2E]">{current.author}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#456B48]">
                      {current.role}
                    </p>
                  </div>

                  <span className="inline-flex items-center self-start sm:self-auto rounded-full bg-[#FAF8F1] border border-[#183C2E]/12 px-4 py-1.5 text-xs text-[#754B35] font-medium">
                    Regular Order: {current.favoriteOrder}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setIndex(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === index ? 'w-8 bg-[#183C2E]' : 'w-2 bg-[#183C2E]/25 hover:bg-[#183C2E]/50'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-[#183C2E]/20 bg-[#FAF8F1] flex items-center justify-center text-[#183C2E] hover:bg-[#183C2E] hover:text-[#FAF8F1] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-[#183C2E]/20 bg-[#FAF8F1] flex items-center justify-center text-[#183C2E] hover:bg-[#183C2E] hover:text-[#FAF8F1] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
