'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Bell, CalendarClock, ChefHat, LayoutDashboard, LogOut, MenuSquare, MessageSquareText, UserCircle2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getCurrentUser, logout as logoutUser } from '@/src/lib/dashboard-api'
import type { User } from '@/src/lib/dashboard-types'

const navItems = [
  { href: '/user/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/user/reservations', label: 'Reservations', icon: CalendarClock },
  { href: '/menu', label: 'Menu', icon: MenuSquare },
  { href: '/user/reviews', label: 'Reviews', icon: MessageSquareText },
  { href: '/user/settings', label: 'Settings', icon: Bell },
  { href: '/user/profile', label: 'Profile', icon: UserCircle2 },
]

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => {
    let active = true

    const loadUser = async () => {
      try {
        const { data } = await getCurrentUser()
        if (active) setUser(data.user ?? null)
      } catch {
        router.replace('/auth/login')
      }
    }

    loadUser()

    return () => {
      active = false
    }
  }, [router])

  const handleLogout = async () => {
    setSigningOut(true)
    try {
      await logoutUser()
    } finally {
      router.push('/auth/login')
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.12),_transparent_30%),linear-gradient(180deg,_#08090d_0%,_#0f172a_100%)] text-white">
      <div className="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="border-b border-white/10 bg-white/5 px-5 py-6 backdrop-blur-xl lg:min-h-screen lg:border-b-0 lg:border-r lg:px-6">
          <Link href="/user/dashboard" className="flex items-center gap-3 text-sm font-semibold tracking-[0.3em] text-amber-300 uppercase">
            <ChefHat className="h-5 w-5" />
            Aureum Panel
          </Link>

          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
            <p className="text-xs uppercase tracking-[0.35em] text-white/45">Signed in as</p>
            <p className="mt-3 text-lg font-semibold text-white">{user?.name ?? 'Loading profile'}</p>
            <p className="mt-1 text-sm text-white/60">{user?.email ?? 'Fetching secure session...'}</p>
          </div>

          <nav className="mt-8 grid gap-2">
            {navItems.map((item) => {
              const active = pathname === item.href
              const Icon = item.icon

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${active ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20' : 'text-white/72 hover:bg-white/8 hover:text-white'}`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10 disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
            {signingOut ? 'Signing out...' : 'Logout'}
          </button>
        </aside>

        <main className="px-4 py-5 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  )
}
