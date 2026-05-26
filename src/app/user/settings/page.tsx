'use client'

import { useEffect, useState } from 'react'
import { getNotifications, markNotificationRead } from '@/src/lib/dashboard-api'
import type { Notification } from '@/src/lib/dashboard-types'

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadNotifications = async () => {
      try {
        const { data } = await getNotifications()
        if (active) setNotifications(data.notifications ?? [])
      } catch {
        if (active) setError('Unable to load notifications.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadNotifications()

    return () => {
      active = false
    }
  }, [])

  const handleRead = async (id: string) => {
    try {
      await markNotificationRead(id)
      const { data } = await getNotifications()
      setNotifications(data.notifications ?? [])
    } catch {
      setError('Unable to update notification state.')
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-300">Notifications</p>
        <h1 className="mt-3 font-serif text-4xl text-white">Reservation confirmation and status updates</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 sm:text-base">
          Keep track of reservation emails and operational updates in one simple feed.
        </p>
      </section>

      {error ? <div className="rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}

      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
        <div className="space-y-4">
          {loading ? (
            <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">Loading notifications...</div>
          ) : notifications.length === 0 ? (
            <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">You have no notifications yet.</div>
          ) : (
            notifications.map((notification) => (
              <article key={notification._id} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-white">{notification.title}</p>
                    <p className="mt-2 text-sm leading-6 text-white/62">{notification.message}</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.28em] text-white/40">{formatDate(notification.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] ${notification.read ? 'bg-white/10 text-white/60' : 'bg-amber-400/15 text-amber-200'}`}>
                      {notification.read ? 'Read' : 'Unread'}
                    </span>
                    {!notification.read ? (
                      <button type="button" onClick={() => handleRead(notification._id)} className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-white/10">
                        Mark read
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  )
}
