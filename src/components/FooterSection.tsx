import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BrandMark } from './BotanicalMotifs'

const CURRENT_YEAR = new Date().getFullYear()

function InstagramIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export function FooterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer
      id="contact"
      className="relative bg-[#183C2E] text-[#FAF8F1] pt-24 pb-12 overflow-hidden"
    >
      {/* Subtle botanical glow */}
      <div
        className="pointer-events-none absolute -top-28 right-0 w-[460px] h-[460px] rounded-full bg-[#456B48]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10">
        {/* Top Split: Visit Us + Interactive Illustrated Map Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 border-b border-[#FAF8F1]/14">
          {/* Left Column: Location, Hours, Contact */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.26em] text-[#A6B58B] font-semibold block mb-3">
                Visit the Sanctuary
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.05] text-[#FAF8F1]">
                Find Your Morning
                <span className="italic font-normal text-[#A6B58B]"> Table.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 pt-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A6B58B] font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Flagship Café</span>
                </div>
                <p className="text-sm text-[#F2EBDD]/85 leading-relaxed">
                  412 Botanical Row, Pearl District
                  <br />
                  Portland, OR 97209
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A6B58B] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Opening Hours</span>
                </div>
                <p className="text-sm text-[#F2EBDD]/85 leading-relaxed">
                  Mon – Fri: 7:00 AM – 6:30 PM
                  <br />
                  Sat – Sun: 7:30 AM – 7:00 PM
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A6B58B] font-semibold">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Contact</span>
                </div>
                <p className="text-sm text-[#F2EBDD]/85 leading-relaxed">
                  +1 (503) 555-0194
                  <br />
                  hello@greenandbean.co
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A6B58B] font-semibold">
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>Follow Along</span>
                </div>
                <div className="flex flex-col gap-1.5 text-sm">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F2EBDD]/85 hover:text-[#A6B58B] transition-colors"
                  >
                    <span>@greenandbean.roastery</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F2EBDD]/65 hover:text-[#A6B58B] transition-colors text-xs"
                  >
                    <span>Daily Roast Journal &amp; Botanical Menu</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#A6B58B] font-semibold mb-3">
                Seasonal Harvest Dispatch
              </p>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#456B48]/40 border border-[#A6B58B]/40 px-5 py-3 text-sm text-[#FAF8F1]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#A6B58B]" />
                  <span>Welcome to the Green &amp; Bean journal. First harvest note arriving soon.</span>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3 max-w-md"
                >
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-[#183C2E]/50 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email for roast drops..."
                      aria-label="Email address for newsletter"
                      className="w-full rounded-full bg-[#FAF8F1] text-[#183C2E] placeholder:text-[#183C2E]/45 pl-11 pr-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#A6B58B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#754B35] hover:bg-[#A6B58B] hover:text-[#183C2E] text-[#FAF8F1] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Stylized Architectural Location / Map Card */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] rounded-[2.2rem] bg-[#F2EBDD] text-[#183C2E] overflow-hidden border border-[#FAF8F1]/15 shadow-[0_28px_60px_rgba(0,0,0,0.28)] p-6 flex flex-col justify-between">
              {/* Custom Botanical District Vector Map */}
              <svg
                viewBox="0 0 600 380"
                className="absolute inset-0 w-full h-full object-cover"
                aria-hidden="true"
              >
                <rect width="600" height="380" fill="#F2EBDD" />
                {/* Park / Botanical Zone */}
                <path
                  d="M360 40 C440 20, 540 50, 570 150 C590 220, 520 310, 420 280 C340 250, 320 110, 360 40 Z"
                  fill="#A6B58B"
                  fillOpacity="0.28"
                />
                {/* Street Grid */}
                <g stroke="#183C2E" strokeOpacity="0.14" strokeWidth="8" strokeLinecap="round">
                  <line x1="0" y1="115" x2="600" y2="95" />
                  <line x1="0" y1="225" x2="600" y2="245" />
                  <line x1="150" y1="0" x2="175" y2="380" />
                  <line x1="335" y1="0" x2="315" y2="380" />
                  <line x1="470" y1="0" x2="495" y2="380" />
                </g>
                {/* Botanical Row Highlight Avenue */}
                <line
                  x1="0"
                  y1="170"
                  x2="600"
                  y2="162"
                  stroke="#456B48"
                  strokeOpacity="0.35"
                  strokeWidth="12"
                />
                {/* Map Labels */}
                <text x="48" y="156" fill="#183C2E" fillOpacity="0.5" fontSize="11" letterSpacing="3">
                  NW BOTANICAL ROW
                </text>
                <text x="415" y="135" fill="#456B48" fillOpacity="0.65" fontSize="11" letterSpacing="2">
                  JAMISON PARK
                </text>
              </svg>

              {/* Animated Map Pin */}
              <div className="relative z-10 my-auto mx-auto flex flex-col items-center">
                <span className="relative flex h-12 w-12 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#456B48] opacity-35" />
                  <span className="relative inline-flex rounded-full h-9 w-9 bg-[#183C2E] text-[#FAF8F1] items-center justify-center shadow-lg">
                    <MapPin className="w-4 h-4" />
                  </span>
                </span>
                <div className="mt-2 rounded-2xl bg-[#FAF8F1]/95 backdrop-blur-sm px-4 py-2 shadow-md border border-[#183C2E]/10 text-center">
                  <p className="font-editorial text-lg font-semibold leading-tight text-[#183C2E]">
                    Green &amp; Bean Flagship
                  </p>
                  <p className="text-[11px] text-[#754B35]">412 Botanical Row · 4 min from Jamison Sq</p>
                </div>
              </div>

              {/* Map Footer Bar */}
              <div className="relative z-10 flex items-center justify-between rounded-2xl bg-[#FAF8F1]/92 backdrop-blur-md px-5 py-3.5 border border-[#183C2E]/10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#456B48] font-semibold">
                    Directions &amp; Patio
                  </p>
                  <p className="text-xs text-[#183C2E]/80">Garden courtyard seating &amp; bike racks</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Pearl+District+Portland+OR"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#183C2E] text-[#FAF8F1] px-4 py-2 text-[11px] uppercase tracking-[0.16em] font-semibold hover:bg-[#456B48] transition-colors"
                >
                  <span>Open Map</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2EBDD]/60">
          <div className="flex items-center gap-2.5">
            <BrandMark className="w-6 h-6" dark={false} />
            <span className="font-editorial text-base text-[#FAF8F1]">Green &amp; Bean</span>
            <span>— A Little Green. A Lot of Good.</span>
          </div>
          <p>© {CURRENT_YEAR} Green &amp; Bean Botanical Coffee House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
