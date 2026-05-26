'use client'

import { useEffect, useMemo, useState } from 'react'
import { Area, AreaChart, Bar, BarChart, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts'
import { Bell, CalendarDays, DollarSign, Users, UtensilsCrossed } from 'lucide-react'
import { getAdminAnalytics } from '@/src/lib/admin-api'
import type { AdminAnalytics } from '@/src/lib/admin-types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Badge } from '@/src/components/ui/badge'

const COLORS = ['#38bdf8', '#f59e0b', '#34d399', '#f43f5e', '#a78bfa']

export default function AdminOverviewPage() {
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const { data } = await getAdminAnalytics()
        if (active) setAnalytics(data.analytics ?? null)
      } catch {
        if (active) setError('Unable to load admin analytics.')
      } finally {
        if (active) setLoading(false)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [])

  const reservationSeries = useMemo(() => {
    if (!analytics) return []
    return analytics.reservationBreakdown.map((item) => ({ name: item._id, value: item.count }))
  }, [analytics])

  const reviewSeries = useMemo(() => {
    if (!analytics) return []
    return analytics.reviewBreakdown.map((item) => ({ name: String(item._id), value: item.count }))
  }, [analytics])

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge className="border-sky-300/20 bg-sky-300/10 text-sky-100">Admin dashboard</Badge>
            <h1 className="mt-4 font-serif text-4xl text-white sm:text-5xl">Operational overview</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 sm:text-base">
              Reservation throughput, user growth, revenue tracking, and content moderation are grouped into one responsive SaaS-style workspace.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-black/20 px-5 py-4 text-sm text-white/68">
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Live mode</p>
            <p className="mt-2 text-lg font-semibold text-white">Protected admin access</p>
          </div>
        </div>
      </section>

      {error ? <div className="rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard title="Reservations" value={loading ? '—' : String(analytics?.reservationCount ?? 0)} icon={CalendarDays} hint="All bookings in the system" />
        <MetricCard title="Users" value={loading ? '—' : String(analytics?.userCount ?? 0)} icon={Users} hint="Registered guest accounts" />
        <MetricCard title="Revenue" value={loading ? '—' : `$${Number(analytics?.revenue ?? 0).toFixed(0)}`} icon={DollarSign} hint="Estimated dining revenue" />
        <MetricCard title="Menu items" value={loading ? '—' : String(analytics?.menuCount ?? 0)} icon={UtensilsCrossed} hint="Available dishes" />
        <MetricCard title="Reviews" value={loading ? '—' : String(analytics?.reviewCount ?? 0)} icon={Bell} hint="Review submissions" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Reservation status</CardTitle>
            <CardDescription>Track bookings by state across the platform.</CardDescription>
          </CardHeader>
          <CardContent className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={reservationSeries}>
                <defs>
                  <linearGradient id="reservationGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" />
                <YAxis stroke="rgba(255,255,255,0.4)" allowDecimals={false} />
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, color: '#fff' }} />
                <Area type="monotone" dataKey="value" stroke="#38bdf8" fill="url(#reservationGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Review moderation</CardTitle>
            <CardDescription>Published vs hidden review distribution.</CardDescription>
          </CardHeader>
          <CardContent className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={reviewSeries} dataKey="value" nameKey="name" innerRadius={72} outerRadius={118} paddingAngle={3}>
                  {reviewSeries.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Revenue trend</CardTitle>
            <CardDescription>Estimated revenue movement over booking states.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reservationSeries}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" />
                <YAxis stroke="rgba(255,255,255,0.4)" />
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, color: '#fff' }} />
                <Line type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Booking distribution</CardTitle>
            <CardDescription>Reservation counts by status.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reservationSeries}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" />
                <YAxis stroke="rgba(255,255,255,0.4)" allowDecimals={false} />
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, color: '#fff' }} />
                <Bar dataKey="value" fill="#34d399" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function MetricCard({ title, value, icon: Icon, hint }: { title: string; value: string; icon: React.ComponentType<{ className?: string }>; hint: string }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between text-white/60">
          <p className="text-xs uppercase tracking-[0.3em]">{title}</p>
          <Icon className="h-5 w-5 text-sky-200" />
        </div>
        <p className="mt-5 text-3xl font-semibold text-white">{value}</p>
        <p className="mt-2 text-sm text-white/60">{hint}</p>
      </CardContent>
    </Card>
  )
}
