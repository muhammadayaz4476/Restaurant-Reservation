'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { Bell, ChefHat, GalleryVertical, LayoutDashboard, LogOut, Mail, MenuSquare, Settings2, Star, Users } from 'lucide-react'
import { adminLogout, getAdminMe } from '@/src/lib/admin-api'
import type { User } from '@/src/lib/dashboard-types'

const navItems = [
  { href: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/reservations', label: 'Reservations', icon: Bell },
  { href: '/admin/menu', label: 'Menu', icon: MenuSquare },
  { href: '/admin/gallery', label: 'Gallery', icon: GalleryVertical },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/reviews', label: 'Reviews', icon: Star },
  { href: '/admin/emails', label: 'Emails', icon: Mail },
]

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const { data } = await getAdminMe()
        if (!active) return

        if (data.user?.role !== 'admin') {
          router.replace('/user/dashboard')
          return
        }

        setUser(data.user)
      } catch {
        router.replace('/auth/login')
      } finally {
        if (active) setLoading(false)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [router])

  const initials = useMemo(() => {
    if (!user?.name) return 'A'
    return user.name
      .split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }, [user?.name])

  const handleLogout = async () => {
    setSigningOut(true)
    try {
      await adminLogout()
    } finally {
      router.push('/auth/login')
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.14),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(251,191,36,0.12),_transparent_22%),linear-gradient(180deg,_#050816_0%,_#0f172a_100%)] text-white">
      <div className="mx-auto grid min-h-screen max-w-[1680px] lg:grid-cols-[290px_minmax(0,1fr)]">
        <aside className="border-b border-white/10 bg-white/5 px-5 py-6 backdrop-blur-xl lg:min-h-screen lg:border-b-0 lg:border-r lg:px-6">
          <Link href="/admin/dashboard" className="flex items-center gap-3 text-sm font-semibold tracking-[0.28em] text-sky-200 uppercase">
            <ChefHat className="h-5 w-5" />
            Admin Panel
          </Link>

          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-300 text-sm font-semibold text-black">{loading ? '...' : initials}</div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/45">Administrator</p>
                <p className="mt-1 text-base font-semibold text-white">{user?.name ?? 'Loading...'}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-white/60">{user?.email ?? 'Fetching secure admin session...'}</p>
          </div>

          <nav className="mt-8 grid gap-2">
            {navItems.map((item) => {
              const active = pathname === item.href
              const Icon = item.icon

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${active ? 'bg-sky-300 text-black shadow-lg shadow-sky-300/20' : 'text-white/72 hover:bg-white/8 hover:text-white'}`}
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

          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/20 p-4 text-sm text-white/60">
            <Settings2 className="h-5 w-5 text-sky-200" />
            <p className="mt-3">Role-based access, file uploads, and email workflows are controlled server-side.</p>
          </div>
        </aside>

        <main className="px-4 py-5 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  )
}
