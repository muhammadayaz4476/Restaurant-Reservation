"use client"

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'The atmosphere is cinematic, but the service feels personal and effortless.',
    name: 'Daniel K.',
    role: 'Private Dining Guest',
    category: 'Chef Special',
    rating: 5,
    initials: 'DK',
    avatarTone: 'from-amber-200/55 via-amber-300/35 to-white/30',
  },
  {
    quote: 'Every course was precise, balanced, and presented like a work of art.',
    name: 'Maya T.',
    role: 'Weekend Tasting Menu',
    category: 'Signature Dish',
    rating: 5,
    initials: 'MT',
    avatarTone: 'from-rose-200/45 via-amber-200/35 to-white/25',
  },
  {
    quote: 'One of the few restaurants that truly understands luxury without noise.',
    name: 'Elena R.',
    role: 'Celebration Dinner',
    category: 'Seasonal',
    rating: 4,
    initials: 'ER',
    avatarTone: 'from-emerald-200/40 via-amber-200/30 to-white/25',
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-sm uppercase tracking-[0.35em] text-amber-200/60"
        >
          Testimonials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-4 text-4xl md:text-5xl font-serif text-white"
        >
          Quiet praise from memorable nights.
        </motion.h2>

        <div className="mt-12 mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 backdrop-blur-xl">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02)_45%,rgba(255,255,255,0.08))]" />

            <div className="relative min-h-[320px] sm:min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={testimonials[activeIndex].name}
                  initial={{ opacity: 0, x: 46 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -46 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="h-full rounded-[1.5rem] border border-white/12 bg-black/20 px-6 py-7 sm:px-8"
                >
                  <Quote className="h-8 w-8 text-amber-200/70" />

                  <blockquote className="mt-4 text-lg leading-8 text-slate-100">
                    “{testimonials[activeIndex].quote}”
                  </blockquote>

                  <figcaption className="mt-8 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br ${testimonials[activeIndex].avatarTone} text-sm font-semibold text-white`}>
                        {testimonials[activeIndex].initials}
                      </div>
                      <div>
                        <div className="text-white font-medium">{testimonials[activeIndex].name}</div>
                        <div className="text-sm text-slate-400">{testimonials[activeIndex].role}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[11px] uppercase tracking-[0.2em] text-amber-100/70">{testimonials[activeIndex].category}</div>
                      <div className="mt-2 flex items-center justify-end gap-0.5 text-amber-300" aria-label={`${testimonials[activeIndex].rating} out of 5`}>
                        {Array.from({ length: 5 }).map((_, index) => (
                          <span key={index} className={index < testimonials[activeIndex].rating ? 'opacity-100' : 'opacity-30'}>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="relative mt-5 flex items-center justify-center gap-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-8 bg-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.45)]' : 'w-2.5 bg-white/35 hover:bg-white/60'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}