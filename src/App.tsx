import React, { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { CoffeeTransition } from './components/CoffeeTransition'
import { MenuSection } from './components/MenuSection'
import { ExperienceSection } from './components/ExperienceSection'
import { SpaceSection } from './components/SpaceSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { FooterSection } from './components/FooterSection'
import { OrderDrawer } from './components/OrderDrawer'
import type { CartEntry } from './components/OrderDrawer'
import type { MenuItem } from './data/coffeeData'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const [orderOpen, setOrderOpen] = useState(false)
  const [cart, setCart] = useState<CartEntry[]>([])

  useEffect(() => {
    // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleNavigate = useCallback((selector: string) => {
    const target = document.querySelector(selector)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -20 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleAddToOrder = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id)
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        )
      }
      return [
        ...prev,
        {
          item,
          quantity: 1,
          milk: 'Oat',
          temp: item.id.includes('iced') ? 'Iced' : 'Hot',
        },
      ]
    })
  }, [])

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.item.id === id ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    )
  }, [])

  const handleUpdateOption = useCallback((id: string, field: 'milk' | 'temp', value: string) => {
    setCart((prev) =>
      prev.map((e) => (e.item.id === id ? { ...e, [field]: value } : e))
    )
  }, [])

  const totalItems = cart.reduce((acc, e) => acc + e.quantity, 0)

  return (
    <div className="min-h-screen bg-[#F2EBDD] text-[#183C2E] paper-grain">
      <Navbar
        cartCount={totalItems}
        onOpenOrder={() => setOrderOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          onOpenOrder={() => setOrderOpen(true)}
          onNavigate={handleNavigate}
        />

        <AboutSection />

        <CoffeeTransition />

        <MenuSection onAddToOrder={handleAddToOrder} />

        <ExperienceSection />

        <SpaceSection />

        <TestimonialsSection />
      </main>

      <FooterSection />

      <OrderDrawer
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onUpdateOption={handleUpdateOption}
        onAddQuick={handleAddToOrder}
        onClearCart={() => setCart([])}
      />
    </div>
  )
}

export default App
