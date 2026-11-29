import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { MENU_ITEMS } from '../data/coffeeData'
import type { MenuItem } from '../data/coffeeData'

export interface CartEntry {
  item: MenuItem
  quantity: number
  milk: 'Oat' | 'Almond' | 'Whole'
  temp: 'Hot' | 'Iced'
}

interface OrderDrawerProps {
  open: boolean
  onClose: () => void
  cart: CartEntry[]
  onUpdateQty: (id: string, delta: number) => void
  onUpdateOption: (id: string, field: 'milk' | 'temp', value: string) => void
  onAddQuick: (item: MenuItem) => void
  onClearCart: () => void
}

export function OrderDrawer({
  open,
  onClose,
  cart,
  onUpdateQty,
  onUpdateOption,
  onAddQuick,
  onClearCart,
}: OrderDrawerProps) {
  const [placed, setPlaced] = useState(false)

  const subtotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0)

  const handlePlaceOrder = () => {
    setPlaced(true)
    window.setTimeout(() => {
      onClearCart()
    }, 350)
  }

  const handleClose = () => {
    setPlaced(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#183C2E]/45 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#FAF8F1] text-[#183C2E] h-full flex flex-col shadow-2xl border-l border-[#183C2E]/10"
            aria-label="Order pickup drawer"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#183C2E]/10 flex items-center justify-between bg-[#F2EBDD]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#456B48]" />
                <div>
                  <h2 className="font-editorial text-2xl font-semibold leading-none">Your Ritual Order</h2>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#754B35] mt-1">
                    Ready in ~8 mins · Botanical Bar
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close order drawer"
                className="w-9 h-9 rounded-full border border-[#183C2E]/15 flex items-center justify-center hover:bg-[#183C2E] hover:text-[#FAF8F1] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {placed ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#456B48]/15 text-[#456B48] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-editorial text-3xl text-[#183C2E] mb-2">
                    Brewing Your Order
                  </h3>
                  <p className="text-sm text-[#183C2E]/75 max-w-xs leading-relaxed mb-7">
                    Our baristas have received your order at 412 Botanical Row. Look for your name on
                    the travertine pickup shelf.
                  </p>
                  <button
                    onClick={handleClose}
                    className="rounded-full bg-[#183C2E] text-[#FAF8F1] px-7 py-3 text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer"
                  >
                    Back to Café
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-10 text-center space-y-6">
                  <p className="font-editorial text-2xl text-[#183C2E]/80">
                    Your tray is currently empty.
                  </p>
                  <p className="text-sm text-[#183C2E]/60">
                    Quick-add one of today’s house favorites:
                  </p>
                  <div className="space-y-2.5 text-left">
                    {MENU_ITEMS.slice(0, 4).map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onAddQuick(item)}
                        className="w-full flex items-center justify-between rounded-2xl bg-[#F2EBDD] p-3.5 hover:bg-[#A6B58B]/25 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-11 h-11 rounded-xl object-cover"
                          />
                          <div>
                            <p className="font-medium text-sm text-[#183C2E]">{item.name}</p>
                            <p className="text-xs text-[#754B35]">${item.price.toFixed(2)}</p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#183C2E] text-[#FAF8F1] px-3 py-1 text-[11px] font-medium">
                          <Plus className="w-3 h-3" /> Add
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                cart.map((entry) => (
                  <div
                    key={entry.item.id}
                    className="rounded-2xl bg-[#F2EBDD] p-4 border border-[#183C2E]/10 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={entry.item.image}
                          alt={entry.item.name}
                          className="w-14 h-14 rounded-xl object-cover"
                        />
                        <div>
                          <h3 className="font-editorial text-xl font-semibold leading-tight">
                            {entry.item.name}
                          </h3>
                          <p className="text-xs text-[#754B35] font-medium">
                            ${(entry.item.price * entry.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 bg-[#FAF8F1] rounded-full px-2 py-1 border border-[#183C2E]/10">
                        <button
                          onClick={() => onUpdateQty(entry.item.id, -1)}
                          aria-label={`Decrease quantity of ${entry.item.name}`}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#183C2E]/10 cursor-pointer"
                        >
                          {entry.quantity === 1 ? (
                            <Trash2 className="w-3 h-3 text-[#754B35]" />
                          ) : (
                            <Minus className="w-3 h-3" />
                          )}
                        </button>
                        <span className="text-xs font-semibold w-5 text-center">
                          {entry.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(entry.item.id, 1)}
                          aria-label={`Increase quantity of ${entry.item.name}`}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#183C2E]/10 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {entry.item.customizableMilk && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#183C2E]/10">
                        <div className="flex items-center gap-1">
                          {(['Oat', 'Almond', 'Whole'] as const).map((m) => (
                            <button
                              key={m}
                              onClick={() => onUpdateOption(entry.item.id, 'milk', m)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                                entry.milk === m
                                  ? 'bg-[#183C2E] text-[#FAF8F1]'
                                  : 'bg-[#FAF8F1] text-[#183C2E]/75'
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center gap-1">
                          {(['Hot', 'Iced'] as const).map((t) => (
                            <button
                              key={t}
                              onClick={() => onUpdateOption(entry.item.id, 'temp', t)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                                entry.temp === t
                                  ? 'bg-[#456B48] text-[#FAF8F1]'
                                  : 'bg-[#FAF8F1] text-[#183C2E]/75'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Footer Checkout */}
            {!placed && cart.length > 0 && (
              <div className="p-6 border-t border-[#183C2E]/10 bg-[#F2EBDD] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#183C2E]/70">Estimated Subtotal</span>
                  <span className="font-editorial text-2xl font-semibold text-[#183C2E]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={handlePlaceOrder}
                  className="w-full rounded-full bg-[#183C2E] hover:bg-[#456B48] text-[#FAF8F1] py-4 text-xs uppercase tracking-[0.2em] font-semibold shadow-lg transition-colors cursor-pointer"
                >
                  Confirm Barista Pickup
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
