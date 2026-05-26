'use client'

import { useEffect, useState } from 'react'
import { Bell, CalendarDays, Clock3, LucideIcon, Star, UtensilsCrossed } from 'lucide-react'
import { getCurrentUser, getMyNotifications, getMyReservations } from '@/src/lib/dashboard-api'
import type { Notification, Reservation, User } from '@/src/lib/dashboard-types'

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))

function DashboardMetric({ label, value, icon: Icon, detail }: { label: string; value: string; icon: LucideIcon; detail: string }) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/6 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl">
      <div className="flex items-center justify-between text-white/60">
        <p className="text-sm uppercase tracking-[0.28em]">{label}</p>
        <Icon className="h-5 w-5 text-amber-300" />
      </div>
      <p className="mt-5 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-white/60">{detail}</p>
    </div>
  )
}

export default function DashboardHomePage() {
  const [user, setUser] = useState<User | null>(null)
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadDashboard = async () => {
      try {
        const [userResponse, reservationsResponse, notificationsResponse] = await Promise.all([
          getCurrentUser(),
          getMyReservations(),
          getMyNotifications(),
        ])

        if (!active) return

        setUser(userResponse.data.user ?? null)
        setReservations(reservationsResponse.data.reservations ?? [])
        setNotifications(notificationsResponse.data.notifications ?? [])
      } catch (dashboardError) {
        if (active) {
          setError('Unable to load dashboard data. Please refresh or sign in again.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadDashboard()

    return () => {
      active = false
    }
  }, [])

  const confirmedReservations = reservations.filter((reservation) => reservation.status === 'confirmed').length
  const cancelledReservations = reservations.filter((reservation) => reservation.status === 'cancelled').length
  const unreadNotifications = notifications.filter((notification) => !notification.read).length
  const upcomingReservation = reservations[0]

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-300">Guest dashboard</p>
            <h1 className="mt-3 font-serif text-4xl text-white sm:text-5xl">Welcome back, {user?.name ?? 'Guest'}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
              Monitor reservation status, browse the menu, submit ratings, and keep your profile in sync with a production-ready restaurant reservation workflow.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-black/20 px-5 py-4 text-sm text-white/68">
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Secure session</p>
            <p className="mt-2 text-lg font-semibold text-white">JWT cookie authentication</p>
            <p className="mt-1">Middleware protects all dashboard routes.</p>
          </div>
        </div>
      </section>

      {error ? <div className="rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DashboardMetric label="Total reservations" value={loading ? '—' : String(reservations.length)} icon={CalendarDays} detail="All reservation records tied to your profile." />
        <DashboardMetric label="Confirmed" value={loading ? '—' : String(confirmedReservations)} icon={Clock3} detail="Reservations currently marked as confirmed." />
        <DashboardMetric label="Cancelled" value={loading ? '—' : String(cancelledReservations)} icon={Bell} detail="Past cancellations are preserved in history." />
        <DashboardMetric label="Unread alerts" value={loading ? '—' : String(unreadNotifications)} icon={Star} detail="Reservation emails and status updates show here." />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Next reservation</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Upcoming booking snapshot</h2>
            </div>
            <UtensilsCrossed className="h-5 w-5 text-amber-300" />
          </div>

          {upcomingReservation ? (
            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-white">{upcomingReservation.fullName}</p>
                  <p className="mt-1 text-sm text-white/60">
                    {formatDate(upcomingReservation.createdAt)} at {upcomingReservation.time}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] ${upcomingReservation.status === 'confirmed' ? 'bg-emerald-400/15 text-emerald-200' : upcomingReservation.status === 'cancelled' ? 'bg-red-400/15 text-red-200' : 'bg-white/10 text-white/70'}`}>
                  {upcomingReservation.status}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3 text-sm text-white/70">
                <div>
                  <p className="text-white/45">Guests</p>
                  <p className="mt-1 text-lg font-semibold text-white">{upcomingReservation.guests}</p>
                </div>
                <div>
                  <p className="text-white/45">Date</p>
                  <p className="mt-1 text-lg font-semibold text-white">{upcomingReservation.date}</p>
                </div>
                <div>
                  <p className="text-white/45">Preference</p>
                  <p className="mt-1 text-lg font-semibold text-white">{upcomingReservation.tablePreference}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-8 text-center text-white/60">
              No reservation yet. Use the Reservations page to book a table.
            </div>
          )}
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Recent notifications</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Service updates</h2>
            </div>
            <Bell className="h-5 w-5 text-amber-300" />
          </div>

          <div className="mt-6 space-y-4">
            {notifications.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">
                Reservation confirmations and status updates will appear here.
              </div>
            ) : (
              notifications.slice(0, 4).map((notification) => (
                <article key={notification._id} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{notification.title}</p>
                      <p className="mt-2 text-sm leading-6 text-white/62">{notification.message}</p>
                    </div>
                    <span className={`mt-1 h-2.5 w-2.5 rounded-full ${notification.read ? 'bg-white/30' : 'bg-amber-300'}`} />
                  </div>
                  <p className="mt-3 text-xs uppercase tracking-[0.28em] text-white/40">{formatDate(notification.createdAt)}</p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
