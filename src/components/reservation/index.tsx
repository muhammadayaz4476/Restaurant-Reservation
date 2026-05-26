"use client"

import { useEffect, useState } from 'react'
import axios, { AxiosError } from 'axios'
import { motion } from 'framer-motion'
import { Button } from '@/src/components/ui/button'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000'

type ReservationItem = {
  _id: string
  fullName: string
  email: string
  phone: string
  guests: number
  date: string
  time: string
  specialRequests?: string
  createdAt: string
}

export default function Reservation() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    guests: '',
    date: '',
    time: '',
    specialRequests: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('')
  const [reservations, setReservations] = useState<ReservationItem[]>([])
  const [isLoadingReservations, setIsLoadingReservations] = useState(true)
  const [reservationsError, setReservationsError] = useState('')
  const [deletingId, setDeletingId] = useState('')

  const fetchReservations = async () => {
    setIsLoadingReservations(true)
    setReservationsError('')

    try {
      const res = await axios.get<{ reservations: ReservationItem[] }>(`${API_BASE_URL}/api/reservations`)
      setReservations(res.data.reservations || [])
    } catch (error) {
      const apiError = error as AxiosError<{ message?: string }>
      setReservationsError(apiError.response?.data?.message || 'Unable to load reservations right now.')
    } finally {
      setIsLoadingReservations(false)
    }
  }

  useEffect(() => {
    fetchReservations()
  }, [])

  const handleDeleteReservation = async (id: string) => {
    setDeletingId(id)
    setStatusMessage('')
    setStatusType('')

    try {
      await axios.delete(`${API_BASE_URL}/api/reservations/${id}`)
      setReservations((prev) => prev.filter((item) => item._id !== id))
      setStatusType('success')
      setStatusMessage('Reservation deleted successfully.')
    } catch (error) {
      const apiError = error as AxiosError<{ message?: string }>
      setStatusType('error')
      setStatusMessage(apiError.response?.data?.message || 'Failed to delete reservation.')
    } finally {
      setDeletingId('')
    }
  }

  const validateForm = () => {
    const requiredFields: Array<keyof typeof formData> = ['fullName', 'email', 'phone', 'guests', 'date', 'time']

    for (const field of requiredFields) {
      if (!formData[field].trim()) {
        return 'Please fill out all required fields.'
      }
    }

    if (Number(formData.guests) < 1) {
      return 'Guests must be at least 1.'
    }

    return ''
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validationMessage = validateForm()

    if (validationMessage) {
      setStatusType('error')
      setStatusMessage(validationMessage)
      return
    }

    setIsSubmitting(true)
    setStatusMessage('')
    setStatusType('')

    try {
      const payload = {
        ...formData,
        guests: Number(formData.guests),
      }

      const res = await axios.post(`${API_BASE_URL}/api/reservations`, payload)

      console.log(res.data)
      setStatusType('success')
      setStatusMessage('Reservation submitted successfully.')
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        guests: '',
        date: '',
        time: '',
        specialRequests: '',
      })
      fetchReservations()
    } catch (error) {
      const apiError = error as AxiosError<{ message?: string }>
      console.log(apiError)
      setStatusType('error')
      setStatusMessage(apiError.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="reservation" className="bg-[#090909] px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/60">Reservation</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-serif text-white leading-tight">Secure your table for an exceptional evening.</h2>
          <p className="mt-6 max-w-xl text-slate-300 leading-8">
            Book ahead for tasting menus, celebratory dinners, and private dining. Our team will tailor the room, timing, and service to your occasion.
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <label className="sr-only" htmlFor="reservation-name">Full name</label>
          <input id="reservation-name" name="fullName" value={formData.fullName} onChange={handleChange} autoComplete="name" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Full name" />

          <label className="sr-only" htmlFor="reservation-email">Email address</label>
          <input id="reservation-email" name="email" value={formData.email} onChange={handleChange} type="email" autoComplete="email" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Email address" />

          <label className="sr-only" htmlFor="reservation-phone">Phone number</label>
          <input id="reservation-phone" name="phone" value={formData.phone} onChange={handleChange} type="tel" autoComplete="tel" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Phone number" />

          <label className="sr-only" htmlFor="reservation-guests">Number of guests</label>
          <input id="reservation-guests" name="guests" value={formData.guests} onChange={handleChange} type="number" min="1" inputMode="numeric" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Guests" />

          <label className="sr-only" htmlFor="reservation-date">Preferred date</label>
          <input id="reservation-date" name="date" value={formData.date} onChange={handleChange} type="date" autoComplete="off" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Date" />

          <label className="sr-only" htmlFor="reservation-time">Preferred time</label>
          <input id="reservation-time" name="time" value={formData.time} onChange={handleChange} type="time" autoComplete="off" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Time" />

          <label className="sr-only" htmlFor="reservation-notes">Special requests</label>
          <textarea id="reservation-notes" name="specialRequests" value={formData.specialRequests} onChange={handleChange} className="sm:col-span-2 min-h-32 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-slate-400 transition-colors focus:border-amber-300/60" placeholder="Special requests" />
          <div className="sm:col-span-2">
            <Button type="submit" className="w-full" aria-label="Request a reservation at Aureum" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Request Reservation'}
            </Button>
            {statusMessage ? (
              <p
                className={`mt-3 text-sm ${
                  statusType === 'success' ? 'text-emerald-300' : 'text-red-300'
                }`}
                role="status"
              >
                {statusMessage}
              </p>
            ) : null}
          </div>
        </motion.form>

        <div className="lg:col-span-2 mt-4 rounded-2xl border border-white/10 bg-black/20 p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-semibold text-white">Recent Reservations</h3>
            <Button type="button" onClick={fetchReservations} className="w-auto" disabled={isLoadingReservations}>
              {isLoadingReservations ? 'Refreshing...' : 'Refresh'}
            </Button>
          </div>

          {reservationsError ? (
            <p className="mt-4 text-sm text-red-300">{reservationsError}</p>
          ) : null}

          {!reservationsError && isLoadingReservations ? (
            <p className="mt-4 text-sm text-slate-300">Loading reservations...</p>
          ) : null}

          {!reservationsError && !isLoadingReservations && reservations.length === 0 ? (
            <p className="mt-4 text-sm text-slate-300">No reservations yet.</p>
          ) : null}

          {!reservationsError && !isLoadingReservations && reservations.length > 0 ? (
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-200">
                <thead>
                  <tr className="border-b border-white/10 text-slate-300">
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Guests</th>
                    <th className="py-2 pr-4">Date</th>
                    <th className="py-2 pr-4">Time</th>
                    <th className="py-2 pr-4">Phone</th>
                    <th className="py-2 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((item) => (
                    <tr key={item._id} className="border-b border-white/5">
                      <td className="py-2 pr-4">{item.fullName}</td>
                      <td className="py-2 pr-4">{item.guests}</td>
                      <td className="py-2 pr-4">{item.date}</td>
                      <td className="py-2 pr-4">{item.time}</td>
                      <td className="py-2 pr-4">{item.phone}</td>
                      <td className="py-2 pr-4">
                        <Button
                          type="button"
                          className="w-auto"
                          onClick={() => handleDeleteReservation(item._id)}
                          disabled={deletingId === item._id}
                        >
                          {deletingId === item._id ? 'Deleting...' : 'Delete'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      </motion.div>
    </section>
  )
}