"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'

const highlights = [
  'Michelin-inspired tasting menus',
  'Rare cellar selections',
  'Private dining experiences',
]

const highlightContainer = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { delayChildren: 0.1, staggerChildren: 0.1 },
  },
}

const highlightItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export default function About() {
  return (
    <section id="about" className="bg-[#090909] px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/60">Our Story</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-serif text-white leading-tight">
            Crafted for diners who expect more than a meal.
          </h2>
          <p className="mt-6 max-w-2xl text-slate-300 leading-8">
            Aureum pairs modern culinary technique with quiet luxury, from candlelit dining rooms to seasonal dishes plated with precision.
          </p>

          <motion.div variants={highlightContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <motion.div
                key={item}
                variants={highlightItem}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 shadow-[0_0_0_rgba(0,0,0,0)] transition-shadow duration-300 hover:shadow-[0_14px_28px_rgba(0,0,0,0.25)]"
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/20"
        >
          <div className="relative h-[440px] overflow-hidden rounded-[1.65rem]">
            <Image
              src="/images/chef.avif"
              alt="Chef preparing Aureum's seasonal cuisine in a refined kitchen portrait"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-[1.06]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}