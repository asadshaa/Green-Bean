import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { BrandMark } from './BotanicalMotifs'

interface NavbarProps {
  cartCount: number
  onOpenOrder: () => void
  onNavigate: (id: string) => void
}

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Our Space', href: '#space' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ cartCount, onOpenOrder, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 px-4 sm:px-8'
            : 'py-5 px-5 sm:px-10'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 rounded-full ${
            scrolled
              ? 'bg-[#FAF8F1]/88 backdrop-blur-md shadow-[0_12px_40px_rgba(24,60,46,0.08)] border border-[#183C2E]/10 px-5 sm:px-7 py-2.5'
              : 'px-1 py-1'
          }`}
        >
          {/* Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <BrandMark className="w-9 h-9 transition-transform duration-500 group-hover:rotate-6" />
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#183C2E]">
                Green &amp; Bean
              </span>
              <span className="text-[9px] uppercase tracking-[0.26em] text-[#456B48] font-medium">
                Botanical Roastery
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative text-xs uppercase tracking-[0.2em] font-medium text-[#183C2E]/85 hover:text-[#183C2E] transition-colors py-1 group"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-[#456B48] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenOrder}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#183C2E] text-[#FAF8F1] px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium shadow-[0_10px_25px_rgba(24,60,46,0.22)] hover:bg-[#456B48] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Order Now</span>
              {cartCount > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#A6B58B] text-[#183C2E] text-[10px] font-bold">
                  {cartCount}
                </span>
              )}
            </motion.button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#183C2E]/15 bg-[#FAF8F1]/80 text-[#183C2E] hover:bg-[#183C2E] hover:text-[#FAF8F1] transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Botanical Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 bg-[#183C2E] text-[#FAF8F1] flex flex-col justify-between p-7"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BrandMark className="w-9 h-9" dark={false} />
                <span className="font-editorial text-2xl font-semibold">Green &amp; Bean</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full border border-[#FAF8F1]/25 flex items-center justify-center text-[#FAF8F1] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.4 }}
                  className="font-editorial text-4xl sm:text-5xl text-[#FAF8F1] hover:text-[#A6B58B] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#FAF8F1]/15 pt-6 flex items-center justify-between text-xs text-[#A6B58B] uppercase tracking-[0.2em]">
              <span>A Little Green. A Lot of Good.</span>
              <button
                onClick={() => {
                  setMobileOpen(false)
                  onOpenOrder()
                }}
                className="underline text-[#FAF8F1] cursor-pointer"
              >
                Order Pickup
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
