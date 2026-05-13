"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '@/src/components/ui/button'

const navigationItems = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#reservation', label: 'Reservation' },
  { href: '#gallery', label: 'Gallery' },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sectionIds = navigationItems.map((item) => item.href.replace('#', ''))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.2, 0.35, 0.6],
      },
    )

    sections.forEach((section) => observer.observe(section))

    const syncHash = () => {
      if (window.location.hash) {
        setActiveSection(window.location.hash)
      }
    }

    syncHash()
    window.addEventListener('hashchange', syncHash)

    return () => {
      window.removeEventListener('hashchange', syncHash)
      sections.forEach((section) => observer.unobserve(section))
      observer.disconnect()
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-4">
        <nav className="flex items-center justify-between rounded-full border border-white/15 bg-black/35 px-5 py-4 backdrop-blur-2xl shadow-[0_18px_46px_rgba(0,0,0,0.32)]" aria-label="Primary navigation">
          <Link href="#hero" className="group flex items-center gap-3" aria-label="Aureum home">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/30 bg-amber-300/10 text-amber-200 font-serif text-lg">
              A
            </span>
            <span className="leading-tight">
              <span className="block text-xs uppercase tracking-[0.35em] text-amber-100/60">Aureum</span>
              <span className="block text-sm text-white/80">Luxury Dining</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navigationItems.map((item) => (
              <motion.div key={item.href} whileHover={{ y: -1 }} className="relative">
                <Link
                  href={item.href}
                  className={`relative text-sm transition-colors ${activeSection === item.href ? 'text-amber-100' : 'text-white/80 hover:text-amber-200'}`}
                >
                  {item.label}
                </Link>

                {activeSection === item.href ? (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute -bottom-2 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.55)]"
                  />
                ) : null}
              </motion.div>
            ))}
          </div>

          <div className="hidden md:block">
            <Link href="#reservation">
              <Button className="shadow-[0_12px_25px_rgba(245,199,85,0.18)]" aria-label="Jump to the reservation form">Reserve</Button>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((value) => !value)}
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-3 text-white md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-auto max-w-7xl px-4 sm:px-6 mt-3"
          >
            <div id="mobile-navigation" className="rounded-3xl border border-white/10 bg-[#101010]/95 p-4 backdrop-blur-2xl">
              <div className="flex flex-col gap-2">
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-2xl px-4 py-3 transition-colors ${activeSection === item.href ? 'bg-amber-300/15 text-amber-100' : 'text-white/85 hover:bg-white/6 hover:text-white'}`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href="#reservation" onClick={() => setIsMenuOpen(false)}>
                  <Button className="mt-2 w-full" aria-label="Jump to the reservation form">Reserve</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}