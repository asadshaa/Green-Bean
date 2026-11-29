import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, Coffee, Plus } from 'lucide-react'
import { MENU_ITEMS } from '../data/coffeeData'
import type { MenuCategory, MenuItem } from '../data/coffeeData'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES: MenuCategory[] = [
  'All',
  'Signature Espresso',
  'Botanical & Iced',
  'Artisan Bakery',
]

interface MenuSectionProps {
  onAddToOrder: (item: MenuItem) => void
}

export function MenuSection({ onAddToOrder }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All')
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.menu-header-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleOrderClick = (item: MenuItem) => {
    onAddToOrder(item)
    setRecentlyAdded(item.id)
    window.setTimeout(() => {
      setRecentlyAdded((prev) => (prev === item.id ? null : prev))
    }, 1100)
  }

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative bg-[#183C2E] text-[#FAF8F1] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      {/* Subtle organic radial glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[#456B48]/22 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="menu-header-reveal inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#A6B58B] font-semibold mb-4">
              <Coffee className="w-3.5 h-3.5" />
              <span>Featured Menu</span>
            </div>
            <h2 className="menu-header-reveal font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.03] text-[#FAF8F1]">
              Crafted Pours &amp;
              <br />
              <span className="italic font-normal text-[#A6B58B]">Morning Provisions.</span>
            </h2>
          </div>

          <p className="menu-header-reveal text-sm sm:text-base text-[#F2EBDD]/75 max-w-md leading-relaxed font-light">
            Every espresso, ceremonial matcha, and laminated pastry is prepared fresh to order with
            traceable organic ingredients.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="menu-header-reveal flex flex-wrap items-center gap-2.5 mb-12">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer ${
                  active ? 'text-[#183C2E]' : 'text-[#FAF8F1]/75 hover:text-[#FAF8F1]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menuCategoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#F2EBDD]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
        >
          {filteredItems.map((item, idx) => {
            const isAdded = recentlyAdded === item.id
            return (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 4) * 0.06 }}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col rounded-[1.85rem] bg-[#F2EBDD] text-[#183C2E] overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.22)] border border-[#FAF8F1]/10"
              >
                {/* Product Photography */}
                <div className="relative aspect-[4/4.3] overflow-hidden bg-[#E5DCC9]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#183C2E]/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Origin / Craft Badge */}
                  <span className="absolute top-4 left-4 rounded-full bg-[#FAF8F1]/92 backdrop-blur-sm px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#183C2E] shadow-sm">
                    {item.badge}
                  </span>

                  {/* Price Pill */}
                  <span className="absolute bottom-4 right-4 rounded-full bg-[#183C2E] text-[#FAF8F1] px-3.5 py-1.5 text-xs font-semibold tracking-wide shadow-md">
                    ${item.price.toFixed(2)}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="flex flex-col flex-1 justify-between p-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#754B35] font-semibold mb-1.5">
                      {item.tastingNotes}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-[1.7rem] font-semibold text-[#183C2E] leading-tight mb-2.5">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#183C2E]/75 leading-relaxed font-light mb-6">
                      {item.description}
                    </p>
                  </div>

                  <button
                    onClick={() => handleOrderClick(item)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 cursor-pointer ${
                      isAdded
                        ? 'bg-[#456B48] text-[#FAF8F1]'
                        : 'bg-[#183C2E] text-[#FAF8F1] hover:bg-[#754B35]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added to Order</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Order</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
