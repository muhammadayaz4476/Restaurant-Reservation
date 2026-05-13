import Image from 'next/image'
import Link from 'next/link'
import { Camera, Globe, Mail, MapPin, Play } from 'lucide-react'

import { Button } from '@/src/components/ui/button'

const instagramPreviews = [
  {
    src: '/images/fine_dining.avif',
    alt: 'Chef plating a tasting menu dish',
  },
  {
    src: '/images/steak.avif',
    alt: 'Signature steak presentation',
  },
  {
    src: '/images/desserts.avif',
    alt: 'Dessert with modern garnish',
  },
  {
    src: '/images/resturant_interior.avif',
    alt: 'Aureum dining interior ambiance',
  },
]

const openingHours = [
  { day: 'Mon - Thu', hours: '5:30 PM - 10:30 PM' },
  { day: 'Fri - Sat', hours: '5:00 PM - 11:30 PM' },
  { day: 'Sunday', hours: '5:00 PM - 9:30 PM' },
]

const socialLinks = [
  { label: 'Instagram', href: '#', icon: Camera },
  { label: 'Facebook', href: '#', icon: Globe },
  { label: 'YouTube', href: '#', icon: Play },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[radial-gradient(circle_at_20%_0%,rgba(245,191,126,0.16),transparent_45%),radial-gradient(circle_at_80%_100%,rgba(148,180,210,0.14),transparent_42%),#090909]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(245,191,126,0.09),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-14 md:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <h4 className="text-2xl font-serif text-white">Aureum</h4>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300/90">
              Fine dining with modern storytelling flavors. Reserve your table and experience the chef&apos;s seasonal signature journey.
            </p>

            <div className="mt-5 flex items-start gap-3 text-sm text-slate-200/90">
              <MapPin className="mt-0.5 h-4 w-4 text-amber-200" />
              <p>18 Riverlight Avenue, Downtown Culinary District, New York</p>
            </div>

            <nav className="mt-5 flex items-center gap-3" aria-label="Social media links">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-200/50 hover:bg-amber-200/10 hover:text-amber-100"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                )
              })}
            </nav>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-100/90">Opening Hours</h5>
            <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-lg">
              {openingHours.map((slot) => (
                <div key={slot.day} className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-200">{slot.day}</span>
                  <span className="text-amber-100/90">{slot.hours}</span>
                </div>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-slate-300/80">
                <Mail className="h-3.5 w-3.5 text-amber-200" />
                reservations@aureum.com
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-100/90">Instagram Previews</h5>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {instagramPreviews.map((preview) => (
                <Link
                  key={preview.src}
                  href="#"
                  className="group relative overflow-hidden rounded-xl border border-white/10"
                  aria-label="Open Instagram preview"
                >
                  <Image
                    src={preview.src}
                    alt={preview.alt}
                    width={180}
                    height={180}
                    loading="lazy"
                    sizes="180px"
                    className="h-24 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-100/90">Newsletter</h5>
            <p className="mt-3 text-sm text-slate-300/90">
              Receive tasting events, seasonal drops, and chef table announcements.
            </p>

            <form className="mt-5 space-y-3">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-amber-200/60 focus:outline-none focus:ring-2 focus:ring-amber-200/20"
              />
              <Button className="w-full" aria-label="Subscribe to Aureum updates">Subscribe</Button>
            </form>

            <div className="mt-5 text-xs text-slate-400">
              By subscribing, you agree to receive occasional dining updates.
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Aureum. Crafted for unforgettable evenings.</p>
          <div className="flex items-center gap-6">
            <Link href="#about" className="transition-colors hover:text-white">About</Link>
            <Link href="#menu" className="transition-colors hover:text-white">Menu</Link>
            <Link href="#reservation" className="transition-colors hover:text-white">Reserve</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
