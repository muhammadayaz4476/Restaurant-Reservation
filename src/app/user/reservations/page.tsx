'use client'

import { useEffect, useState } from 'react'
import { cancelReservation, createReservation, getCurrentUser, getMyReservations } from '@/src/lib/dashboard-api'
import type { Reservation, User } from '@/src/lib/dashboard-types'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  guests: '2',
  date: '',
  time: '',
  tablePreference: 'Standard',
  specialRequests: '',
}

export default function ReservationsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [cancellingId, setCancellingId] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadReservations = async () => {
      try {
        const [userResponse, reservationsResponse] = await Promise.all([getCurrentUser(), getMyReservations()])

        if (!active) return

        const resolvedUser = userResponse.data.user ?? null
        setUser(resolvedUser)
        setReservations(reservationsResponse.data.reservations ?? [])
        setForm((current) => ({
          ...current,
          fullName: resolvedUser?.name ?? current.fullName,
          email: resolvedUser?.email ?? current.email,
          phone: resolvedUser?.phone ?? current.phone,
        }))
      } catch {
        if (active) setError('Unable to load reservation data.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadReservations()

    return () => {
      active = false
    }
  }, [])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!form.fullName || !form.email || !form.phone || !form.date || !form.time) {
      setError('Please complete every required field before booking.')
      return
    }

    const guests = Number(form.guests)

    if (!Number.isFinite(guests) || guests < 1) {
      setError('Guest count must be at least 1.')
      return
    }

    setSubmitting(true)

    try {
      await createReservation({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        guests,
        date: form.date,
        time: form.time,
        tablePreference: form.tablePreference,
        specialRequests: form.specialRequests,
      })

      const { data } = await getMyReservations()
      setReservations(data.reservations ?? [])
      setMessage('Reservation confirmed and email notification triggered.')
      setForm((current) => ({
        ...current,
        guests: '2',
        date: '',
        time: '',
        specialRequests: '',
      }))
    } catch (reservationError) {
      setError('Unable to create the reservation. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleCancel = async (reservationId: string) => {
    setCancellingId(reservationId)
    setError('')
    try {
      await cancelReservation(reservationId)
      const { data } = await getMyReservations()
      setReservations(data.reservations ?? [])
      setMessage('Reservation cancelled successfully.')
    } catch {
      setError('Unable to cancel the reservation.')
    } finally {
      setCancellingId('')
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-300">Reservations</p>
        <h1 className="mt-3 font-serif text-4xl text-white">Book, track, and manage your tables</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 sm:text-base">
          The booking form uses secure authenticated requests, validates input before submit, and sends a confirmation email through the backend.
        </p>
      </section>

      {message ? <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">{message}</div> : null}
      {error ? <div className="rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Reserve a table</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="fullName" value={form.fullName} onChange={handleChange} />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
            <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} />
            <Field label="Guests" name="guests" type="number" min="1" value={form.guests} onChange={handleChange} />
            <Field label="Date" name="date" type="date" value={form.date} onChange={handleChange} />
            <Field label="Time" name="time" type="time" value={form.time} onChange={handleChange} />
            <label className="sm:col-span-2 grid gap-2 text-sm text-white/70">
              Table preference
              <select name="tablePreference" value={form.tablePreference} onChange={handleChange} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-amber-300/60">
                <option>Standard</option>
                <option>Window</option>
                <option>Private booth</option>
                <option>Chef's table</option>
              </select>
            </label>
            <label className="sm:col-span-2 grid gap-2 text-sm text-white/70">
              Special requests
              <textarea name="specialRequests" value={form.specialRequests} onChange={handleChange} rows={4} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-amber-300/60" placeholder="Anniversary note, dietary preference, seating request" />
            </label>
          </div>

          <button disabled={submitting || loading} className="mt-6 w-full rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? 'Booking table...' : 'Book table'}
          </button>
        </form>

        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Reservation history</h2>
            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.28em] text-white/60">{reservations.length} records</span>
          </div>

          <div className="mt-6 space-y-4">
            {loading ? (
              <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">Loading reservations...</div>
            ) : reservations.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">Your reservation history will appear here once you book a table.</div>
            ) : (
              reservations.map((reservation) => (
                <article key={reservation._id} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-white">{reservation.fullName}</p>
                      <p className="mt-1 text-sm text-white/60">
                        {reservation.date} at {reservation.time} • {reservation.guests} guests • {reservation.tablePreference}
                      </p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] ${reservation.status === 'confirmed' ? 'bg-emerald-400/15 text-emerald-200' : reservation.status === 'cancelled' ? 'bg-red-400/15 text-red-200' : 'bg-white/10 text-white/70'}`}>
                      {reservation.status}
                    </span>
                  </div>
                  {reservation.specialRequests ? <p className="mt-4 text-sm leading-6 text-white/62">{reservation.specialRequests}</p> : null}
                  <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.28em] text-white/40">
                    <span>Email sent: {reservation.confirmationEmailSent ? 'yes' : 'no'}</span>
                    {reservation.status !== 'cancelled' ? (
                      <button type="button" onClick={() => handleCancel(reservation._id)} disabled={cancellingId === reservation._id} className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-white/10 disabled:opacity-50">
                        {cancellingId === reservation._id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    ) : null}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="grid gap-2 text-sm text-white/70">
      {label}
      <input {...props} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-amber-300/60" />
    </label>
  )
}
