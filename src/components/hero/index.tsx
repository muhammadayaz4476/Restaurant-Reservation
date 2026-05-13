"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{ scale: [1.04, 1.08, 1.04], y: [0, -8, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Image
          src="/images/hero.avif"
          alt="Luxury dining room at Aureum with warm lighting and an elegant evening atmosphere"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      </motion.div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,209,114,0.18),transparent_35%),linear-gradient(to_bottom,rgba(4,4,4,0.62),rgba(4,4,4,0.92))]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(0,0,0,0.58)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.52),transparent_22%,transparent_78%,rgba(0,0,0,0.52))]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#090909] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 md:py-32 w-full">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs uppercase tracking-[0.34em] text-amber-100/90 backdrop-blur-md"
          >
            Reserve an evening to remember
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold leading-[0.95] text-white drop-shadow-[0_16px_50px_rgba(0,0,0,0.78)]"
          >
            An Evening of Culinary Excellence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg md:text-xl text-slate-100 leading-8 drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
          >
            Indulge in a refined tasting menu, curated wines, and an atmosphere crafted for unforgettable moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="relative mt-10 w-full md:w-[94%] lg:w-[82%]"
          >
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-white/12 bg-white/5 backdrop-blur-2xl shadow-[0_28px_60px_rgba(0,0,0,0.35)]" />
            <div className="pointer-events-none absolute inset-0 rounded-[1.6rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02)_45%,rgba(255,255,255,0.08))]" />

            <div className="relative rounded-[1.6rem] border border-white/12 bg-black/22 p-4 md:p-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a href="#reservation" aria-label="Reserve a table at Aureum" className="inline-flex items-center justify-center rounded-full px-7 py-3.5 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-black font-semibold shadow-[0_18px_35px_rgba(245,199,85,0.28)] transition-transform hover:-translate-y-0.5">
                  Reserve Now
                </a>
                <a href="#menu" aria-label="Explore Aureum's menu" className="inline-flex items-center justify-center rounded-full px-7 py-3.5 border border-white/22 text-white bg-white/8 backdrop-blur-md transition-colors hover:bg-white/14">
                  Explore Menu
                </a>
              </motion.div>

              <div className="mt-5 rounded-2xl bg-white/6 backdrop-blur-xl border border-white/10 p-5 md:p-6 flex items-center justify-between gap-4 shadow-xl shadow-black/20">
                <div>
                  <div className="text-sm uppercase tracking-[0.25em] text-amber-100/75">Private dining & tasting menus</div>
                  <div className="mt-2 text-white font-semibold text-lg">Seasonal, locally sourced ingredients</div>
                </div>

                <div className="hidden sm:flex items-center gap-4">
                  <div className="text-sm text-slate-200">Open Tue–Sun</div>
                  <a href="#reservation" className="inline-flex items-center justify-center rounded-full px-4 py-2 bg-amber-400 text-black font-medium">Book</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
