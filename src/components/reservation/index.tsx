"use client"

import { motion } from 'framer-motion'
import { Button } from '@/src/components/ui/button'

export default function Reservation() {
  return (
    <section id="reservation" className="bg-[#090909] px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/60">Reservation</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-serif text-white leading-tight">Secure your table for an exceptional evening.</h2>
          <p className="mt-6 max-w-xl text-slate-300 leading-8">
            Book ahead for tasting menus, celebratory dinners, and private dining. Our team will tailor the room, timing, and service to your occasion.
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <label className="sr-only" htmlFor="reservation-name">Full name</label>
          <input id="reservation-name" name="name" autoComplete="name" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Full name" />

          <label className="sr-only" htmlFor="reservation-email">Email address</label>
          <input id="reservation-email" name="email" type="email" autoComplete="email" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Email address" />

          <label className="sr-only" htmlFor="reservation-date">Preferred date</label>
          <input id="reservation-date" name="date" autoComplete="off" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Date" />

          <label className="sr-only" htmlFor="reservation-party-size">Party size</label>
          <input id="reservation-party-size" name="partySize" inputMode="numeric" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Party size" />

          <label className="sr-only" htmlFor="reservation-notes">Special requests</label>
          <textarea id="reservation-notes" name="notes" className="sm:col-span-2 min-h-32 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Special requests" />
          <div className="sm:col-span-2">
            <Button className="w-full" aria-label="Request a reservation at Aureum">Request Reservation</Button>
          </div>
        </motion.form>
      </motion.div>
    </section>
  )
}