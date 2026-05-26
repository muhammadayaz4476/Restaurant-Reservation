import Link from 'next/link'
import { BellRing, CalendarDays, ChefHat, LockKeyhole, MenuSquare, Star } from 'lucide-react'
import Hero from '@/src/components/hero'

export default function Home() {
  return (
    <>
      <Hero />
      <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.15),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08),_transparent_22%),linear-gradient(180deg,_#08090d_0%,_#111827_100%)] text-white">
        <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 lg:px-10">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.45em] text-amber-300 uppercase">Aureum Reserve</p>
            <p className="mt-2 text-sm text-white/60">Guest panel for reservations, menu browsing, and profile control.</p>
          </div>
          <div className="hidden gap-3 sm:flex">
            <Link href="/auth/login" className="rounded-full border border-white/12 bg-white/6 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">Login</Link>
            <Link href="/auth/register" className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-amber-300">Create account</Link>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-0">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm text-amber-200">
              <ChefHat className="h-4 w-4" />
              Full-stack restaurant user panel
            </div>
            <div className="space-y-6">
              <h1 className="max-w-3xl font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
                A polished guest dashboard for reservations, discovery, and service updates.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/68">
                Book tables, review dishes, track reservation status, and manage your profile in a secure JWT-backed panel built with Next.js, Tailwind CSS, Express, and MongoDB Atlas.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/user/dashboard" className="rounded-full bg-amber-400 px-6 py-4 text-center text-sm font-semibold text-black transition hover:bg-amber-300">
                Open dashboard
              </Link>
              <Link href="/auth/login" className="rounded-full border border-white/12 bg-white/6 px-6 py-4 text-center text-sm font-medium text-white transition hover:bg-white/10">
                Sign in securely
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Protected routes', value: 'JWT + middleware', icon: LockKeyhole },
                { label: 'Operations', value: 'Book, cancel, history', icon: CalendarDays },
                { label: 'Guest experience', value: 'Email + notifications', icon: BellRing },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-white/6 p-5 backdrop-blur">
                    <Icon className="h-5 w-5 text-amber-300" />
                    <p className="mt-4 text-sm text-white/55">{item.label}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-black/25 p-5">
                <p className="text-sm text-white/55">Active guest flow</p>
                <p className="mt-3 text-3xl font-semibold">05</p>
                <p className="mt-2 text-sm text-white/60">Dashboard modules live in one panel.</p>
              </div>
              <div className="rounded-[1.5rem] bg-black/25 p-5">
                <p className="text-sm text-white/55">Average rating</p>
                <div className="mt-3 flex items-center gap-2 text-3xl font-semibold">
                  4.9 <Star className="h-6 w-6 fill-amber-300 text-amber-300" />
                </div>
                <p className="mt-2 text-sm text-white/60">Menu discovery and reviews stay connected.</p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-amber-200">Highlights</p>
              <div className="mt-5 grid gap-4 text-sm text-white/70">
                <p>Secure authentication with cookie-based JWT sessions.</p>
                <p>Responsive booking workflow with validation and cancellation.</p>
                <p>Menu search, category filters, reviews, profile editing, and notifications.</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-amber-400/20 to-transparent p-5">
                <p className="text-sm text-white/55">Database</p>
                <p className="mt-2 text-xl font-semibold">MongoDB Atlas</p>
              </div>
              <div className="rounded-[1.5rem] bg-gradient-to-br from-white/10 to-transparent p-5">
                <p className="text-sm text-white/55">API stack</p>
                <p className="mt-2 text-xl font-semibold">Express + Axios</p>
              </div>
            </div>
          </div>
        </div>
        </section>
      </main>
    </>
  )
}
