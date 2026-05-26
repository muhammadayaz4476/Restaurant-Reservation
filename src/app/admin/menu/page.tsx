'use client'

import { useEffect, useMemo, useState } from 'react'
import { adminGetError, createAdminMenuItem, deleteAdminMenuItem, getAdminMenuItems, updateAdminMenuItem } from '@/src/lib/admin-api'
import type { AdminMenuItem } from '@/src/lib/admin-types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Badge } from '@/src/components/ui/badge'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Select } from '@/src/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'
import { Textarea } from '@/src/components/ui/textarea'

const emptyForm = { name: '', category: '', description: '', price: '', rating: '4.8', featured: false, available: true }

export default function AdminMenuPage() {
  const [items, setItems] = useState<AdminMenuItem[]>([])
  const [form, setForm] = useState(emptyForm)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [editingId, setEditingId] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const { data } = await getAdminMenuItems()
        if (active) setItems(data.menuItems ?? [])
      } catch {
        if (active) setError('Unable to load menu items.')
      } finally {
        if (active) setLoading(false)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [])

  const submitLabel = useMemo(() => (editingId ? 'Update dish' : 'Add dish'), [editingId])

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId('')
    setImageFile(null)
  }

  const onEdit = (item: AdminMenuItem) => {
    setEditingId(item._id)
    setForm({
      name: item.name,
      category: item.category,
      description: item.description,
      price: String(item.price),
      rating: String(item.rating),
      featured: Boolean(item.featured),
      available: Boolean(item.available),
    })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setError('')

    try {
      const payload = new FormData()
      payload.append('name', form.name)
      payload.append('category', form.category)
      payload.append('description', form.description)
      payload.append('price', form.price)
      payload.append('rating', form.rating)
      payload.append('featured', String(form.featured))
      payload.append('available', String(form.available))
      if (imageFile) payload.append('image', imageFile)

      if (editingId) {
        await updateAdminMenuItem(editingId, payload)
      } else {
        await createAdminMenuItem(payload)
      }

      const { data } = await getAdminMenuItems()
      setItems(data.menuItems ?? [])
      resetForm()
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to save menu item.'))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteAdminMenuItem(id)
      setItems((current) => current.filter((item) => item._id !== id))
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to delete menu item.'))
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card>
        <CardHeader>
          <CardTitle>{submitLabel}</CardTitle>
          <CardDescription>Upload or edit dishes with Cloudinary image support.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <Input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Dish name" />
            <Input value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} placeholder="Category" />
            <Textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} rows={4} placeholder="Dish description" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input value={form.price} onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))} placeholder="Price" type="number" step="0.01" />
              <Input value={form.rating} onChange={(event) => setForm((current) => ({ ...current, rating: event.target.value }))} placeholder="Rating" type="number" step="0.1" min="1" max="5" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
                <input type="checkbox" checked={form.featured} onChange={(event) => setForm((current) => ({ ...current, featured: event.target.checked }))} />
                Featured dish
              </label>
              <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
                <input type="checkbox" checked={form.available} onChange={(event) => setForm((current) => ({ ...current, available: event.target.checked }))} />
                Available
              </label>
            </div>
            <input type="file" accept="image/*" onChange={(event) => setImageFile(event.target.files?.[0] ?? null)} className="text-sm text-white/70" />
            <div className="flex gap-3">
              <Button type="submit" disabled={saving}>{saving ? 'Saving...' : submitLabel}</Button>
              <Button type="button" variant="outline" onClick={resetForm}>Reset</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Menu inventory</CardTitle>
          <CardDescription>Manage live dishes and pricing.</CardDescription>
        </CardHeader>
        <CardContent>
          {error ? <div className="mb-4 rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}
          <div className="overflow-x-auto rounded-[1.5rem] border border-white/10 bg-black/15">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Dish</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={5}>Loading menu...</TableCell></TableRow>
                ) : items.length === 0 ? (
                  <TableRow><TableCell colSpan={5}>No menu items found.</TableCell></TableRow>
                ) : items.map((item) => (
                  <TableRow key={item._id}>
                    <TableCell>
                      <div>
                        <p className="font-semibold text-white">{item.name}</p>
                        <p className="text-xs text-white/45 line-clamp-2">{item.description}</p>
                      </div>
                    </TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>${Number(item.price).toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge className={item.available ? 'border-emerald-300/20 bg-emerald-300/10 text-emerald-100' : 'border-red-300/20 bg-red-300/10 text-red-100'}>
                        {item.available ? 'Available' : 'Hidden'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" onClick={() => onEdit(item)}>Edit</Button>
                        <Button variant="ghost" onClick={() => handleDelete(item._id)}>Delete</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
