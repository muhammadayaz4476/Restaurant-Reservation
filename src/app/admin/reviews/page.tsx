'use client'

import { useEffect, useState } from 'react'
import { adminGetError, getAdminReviews, updateReviewApproval } from '@/src/lib/admin-api'
import type { AdminReview } from '@/src/lib/admin-types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Badge } from '@/src/components/ui/badge'
import { Button } from '@/src/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<AdminReview[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const { data } = await getAdminReviews()
        if (active) setReviews(data.reviews ?? [])
      } catch {
        if (active) setError('Unable to load reviews.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [])

  const handleApproval = async (id: string, published: boolean) => {
    try {
      await updateReviewApproval(id, published)
      const { data } = await getAdminReviews()
      setReviews(data.reviews ?? [])
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to update review.'))
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Review management</CardTitle>
        <CardDescription>Approve or hide submitted reviews before they appear publicly.</CardDescription>
      </CardHeader>
      <CardContent>
        {error ? <div className="mb-4 rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}
        <div className="overflow-x-auto rounded-[1.5rem] border border-white/10 bg-black/15">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Guest</TableHead>
                <TableHead>Dish</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={5}>Loading reviews...</TableCell></TableRow>
              ) : reviews.length === 0 ? (
                <TableRow><TableCell colSpan={5}>No reviews found.</TableCell></TableRow>
              ) : reviews.map((review) => (
                <TableRow key={review._id}>
                  <TableCell>
                    {typeof review.user === 'string' ? review.user : review.user.name}
                  </TableCell>
                  <TableCell className="font-semibold text-white">{review.menuItemName}</TableCell>
                  <TableCell>{review.rating}/5</TableCell>
                  <TableCell>
                    <Badge className={review.published ? 'border-emerald-300/20 bg-emerald-300/10 text-emerald-100' : 'border-red-300/20 bg-red-300/10 text-red-100'}>
                      {review.published ? 'Approved' : 'Hidden'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => handleApproval(review._id, true)}>Approve</Button>
                      <Button variant="ghost" onClick={() => handleApproval(review._id, false)}>Reject</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
