'use client'

import { useEffect, useState } from 'react'
import { adminGetError, createGalleryItem, deleteGalleryItem, getGalleryItems } from '@/src/lib/admin-api'
import type { GalleryItem } from '@/src/lib/admin-types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Textarea } from '@/src/components/ui/textarea'

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Gallery')
  const [caption, setCaption] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const { data } = await getGalleryItems()
        if (active) setItems(data.galleryItems ?? [])
      } catch {
        if (active) setError('Unable to load gallery items.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!imageFile || !title.trim()) return setError('Title and image are required.')

    setSaving(true)
    setError('')

    try {
      const payload = new FormData()
      payload.append('title', title)
      payload.append('category', category)
      payload.append('caption', caption)
      payload.append('image', imageFile)

      await createGalleryItem(payload)
      const { data } = await getGalleryItems()
      setItems(data.galleryItems ?? [])
      setTitle('')
      setCategory('Gallery')
      setCaption('')
      setImageFile(null)
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to upload gallery item.'))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteGalleryItem(id)
      setItems((current) => current.filter((item) => item._id !== id))
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to delete gallery item.'))
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <Card>
        <CardHeader>
          <CardTitle>Upload gallery item</CardTitle>
          <CardDescription>Curate the restaurant photo feed with Cloudinary uploads.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Title" />
            <Input value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Category" />
            <Textarea value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Caption" rows={4} />
            <input type="file" accept="image/*" onChange={(event) => setImageFile(event.target.files?.[0] ?? null)} className="text-sm text-white/70" />
            <Button type="submit" disabled={saving}>{saving ? 'Uploading...' : 'Upload image'}</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Gallery library</CardTitle>
          <CardDescription>Delete outdated images as you refresh the brand story.</CardDescription>
        </CardHeader>
        <CardContent>
          {error ? <div className="mb-4 rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {loading ? (
              <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">Loading gallery...</div>
            ) : items.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-black/15 p-6 text-sm text-white/60">No gallery items yet.</div>
            ) : items.map((item) => (
              <article key={item._id} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/20">
                <img src={item.imageUrl} alt={item.title} className="h-48 w-full object-cover" />
                <div className="space-y-3 p-4">
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="text-sm text-white/60">{item.category}</p>
                  <Button variant="ghost" onClick={() => handleDelete(item._id)}>Delete</Button>
                </div>
              </article>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
