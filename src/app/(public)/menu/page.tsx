'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Filter, Search } from 'lucide-react'
import { getMenuItems } from '@/src/lib/dashboard-api'
import type { MenuItem } from '@/src/lib/dashboard-types'

const categories = ['All', 'Seafood', 'Tasting', 'Grill', 'Vegetarian', 'Starters', 'Dessert', 'Beverages']

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadItems = async () => {
      setLoading(true)
      setError('')

      try {
        const { data } = await getMenuItems({ search, category: category === 'All' ? '' : category })

        if (active) setItems(data.items ?? [])
      } catch {
        if (active) setError('Unable to load menu items right now.')
      } finally {
        if (active) setLoading(false)
      }
    }

    const handle = window.setTimeout(loadItems, 180)

    return () => {
      active = false
      window.clearTimeout(handle)
    }
  }, [search, category])

  const filteredCategories = useMemo(() => categories, [])

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-300">Menu</p>
        <h1 className="mt-3 font-serif text-4xl text-white">Search dishes and filter by category</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 sm:text-base">
          The menu endpoint supports search and category filters so the user panel feels fast and usable even as the catalog grows.
        </p>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/65">
            <Search className="h-4 w-4 text-amber-300" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search dishes, ingredients, descriptions..." className="w-full bg-transparent outline-none placeholder:text-white/35" />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-4 w-4 text-white/55" />
            {filteredCategories.map((item) => (
              <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm transition ${item === category ? 'bg-amber-400 text-black' : 'border border-white/10 bg-white/6 text-white/72 hover:bg-white/10'}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {error ? <div className="rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">Loading menu...</div>
        ) : items.length === 0 ? (
          <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">No dishes matched your search.</div>
        ) : (
          items.map((item) => (
            <article key={item._id} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/6 shadow-[0_20px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl">
              <div className="aspect-[16/11] overflow-hidden bg-black/30">
                {item.image ? <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" /> : null}
              </div>
              <div className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-white">{item.name}</p>
                    <p className="mt-1 text-sm uppercase tracking-[0.3em] text-white/40">{item.category}</p>
                  </div>
                  <p className="rounded-full bg-amber-400/15 px-3 py-1 text-sm font-semibold text-amber-200">${item.price.toFixed(2)}</p>
                </div>
                <p className="text-sm leading-6 text-white/64">{item.description}</p>
                <div className="flex items-center justify-between text-sm text-white/55">
                  <span>Rating {item.rating.toFixed(1)}</span>
                  {item.featured ? <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs uppercase tracking-[0.26em] text-amber-200">Featured</span> : null}
                </div>
                <Link href={`/user/reviews?menuItem=${item._id}&name=${encodeURIComponent(item.name)}`} className="inline-flex w-full items-center justify-center rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                  Write review
                </Link>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  )
}
