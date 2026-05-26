'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { createReview, getMenuItems, getMyReviews } from '@/src/lib/dashboard-api'
import type { MenuItem, Review } from '@/src/lib/dashboard-types'

export default function ReviewsClient() {
  const searchParams = useSearchParams()
  const selectedMenuItem = searchParams.get('menuItem') ?? ''
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [menuItem, setMenuItem] = useState(selectedMenuItem)
  const [rating, setRating] = useState('5')
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadData = async () => {
      try {
        const [menuResponse, reviewsResponse] = await Promise.all([getMenuItems(), getMyReviews()])

        if (!active) return

        setMenuItems(menuResponse.data.items ?? [])
        setReviews(reviewsResponse.data.reviews ?? [])

        if (!menuItem && menuResponse.data.items?.[0]) {
          setMenuItem(menuResponse.data.items[0]._id)
        }
      } catch {
        if (active) setError('Unable to load reviews right now.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadData()

    return () => {
      active = false
    }
  }, [])

  const selectedDish = useMemo(() => menuItems.find((item) => item._id === menuItem), [menuItems, menuItem])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!menuItem || !comment.trim()) {
      setError('Select a dish and add a comment before submitting.')
      return
    }

    setSubmitting(true)

    try {
      await createReview({ menuItem, rating: Number(rating), comment })
      const { data } = await getMyReviews()
      setReviews(data.reviews ?? [])
      setMessage('Review submitted successfully.')
      setComment('')
      setRating('5')
    } catch {
      setError('Unable to submit your review.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-300">Reviews</p>
        <h1 className="mt-3 font-serif text-4xl text-white">Add reviews and rate food items</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 sm:text-base">
          Guest ratings are stored in MongoDB and tied back to menu items so you can track feedback over time.
        </p>
      </section>

      {message ? <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">{message}</div> : null}
      {error ? <div className="rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Share feedback</h2>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm text-white/70">
              Dish
              <select value={menuItem} onChange={(event) => setMenuItem(event.target.value)} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-amber-300/60">
                {menuItems.map((item) => (
                  <option key={item._id} value={item._id}>{item.name}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm text-white/70">
              Rating
              <select value={rating} onChange={(event) => setRating(event.target.value)} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-amber-300/60">
                {Array.from({ length: 5 }, (_, index) => index + 1).map((value) => (
                  <option key={value} value={value}>{value}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm text-white/70">
              Comment
              <textarea value={comment} onChange={(event) => setComment(event.target.value)} rows={5} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-amber-300/60" placeholder="Tell us what stood out about the dish..." />
            </label>
          </div>

          <button disabled={submitting || loading} className="mt-6 w-full rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? 'Submitting review...' : 'Submit review'}
          </button>

          {selectedDish ? (
            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/20 p-4 text-sm text-white/65">
              Reviewing <span className="font-semibold text-white">{selectedDish.name}</span> in {selectedDish.category}.
            </div>
          ) : null}
        </form>

        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Your review history</h2>
          <div className="mt-6 space-y-4">
            {loading ? (
              <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">Loading reviews...</div>
            ) : reviews.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">No reviews yet. Submit your first rating from this panel.</div>
            ) : (
              reviews.map((review) => (
                <article key={review._id} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-white">{review.menuItemName}</p>
                      <p className="mt-1 text-sm text-white/60">{review.comment}</p>
                    </div>
                    <span className="rounded-full bg-amber-400/15 px-3 py-1 text-sm font-semibold text-amber-200">{review.rating}/5</span>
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