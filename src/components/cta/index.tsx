"use client"

import { Button } from '@/src/components/ui/button'

export default function CTA() {
  return (
    <section className="bg-[#0c0c0c] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-amber-300/10 bg-[linear-gradient(135deg,rgba(245,199,85,0.12),rgba(255,255,255,0.04))] p-8 md:p-12 lg:p-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-100/70">Ready to dine?</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-serif text-white leading-tight">
              Book your next refined dinner at Aureum.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button aria-label="Reserve a table at Aureum">Reserve Table</Button>
            <Button variant="outline" aria-label="View Aureum's menu">View Menu</Button>
          </div>
        </div>
      </div>
    </section>
  )
}