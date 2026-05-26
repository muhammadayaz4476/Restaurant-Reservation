'use client'

import { useEffect, useState } from 'react'
import { adminGetError, deleteAdminReservation, getAdminReservations, updateReservationStatus } from '@/src/lib/admin-api'
import type { AdminReservation } from '@/src/lib/admin-types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Badge } from '@/src/components/ui/badge'
import { Button } from '@/src/components/ui/button'
import { Select } from '@/src/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'

const statuses: AdminReservation['status'][] = ['pending', 'confirmed', 'rejected', 'cancelled', 'completed']

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<AdminReservation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const { data } = await getAdminReservations()
        if (active) setReservations(data.reservations ?? [])
      } catch {
        if (active) setError('Unable to load reservations.')
      } finally {
        if (active) setLoading(false)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [])

  const handleStatus = async (id: string, status: AdminReservation['status']) => {
    try {
      await updateReservationStatus(id, status)
      const { data } = await getAdminReservations()
      setReservations(data.reservations ?? [])
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to update reservation status.'))
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteAdminReservation(id)
      setReservations((current) => current.filter((reservation) => reservation._id !== id))
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to delete reservation.'))
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservation management</CardTitle>
        <CardDescription>Approve, reject, complete, or delete table bookings.</CardDescription>
      </CardHeader>
      <CardContent>
        {error ? <div className="mb-4 rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}
        <div className="overflow-x-auto rounded-[1.5rem] border border-white/10 bg-black/15">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Guest</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Guests</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6}>Loading reservations...</TableCell>
                </TableRow>
              ) : reservations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6}>No reservations found.</TableCell>
                </TableRow>
              ) : (
                reservations.map((reservation) => (
                  <TableRow key={reservation._id}>
                    <TableCell>
                      <div>
                        <p className="font-semibold text-white">{reservation.fullName}</p>
                        <p className="text-xs text-white/45">{reservation.tablePreference}</p>
                      </div>
                    </TableCell>
                    <TableCell>{reservation.email}</TableCell>
                    <TableCell>
                      <div>
                        <p>{reservation.date}</p>
                        <p className="text-xs text-white/45">{reservation.time}</p>
                      </div>
                    </TableCell>
                    <TableCell>{reservation.guests}</TableCell>
                    <TableCell>
                      <Badge className={reservation.status === 'confirmed' ? 'border-emerald-300/20 bg-emerald-300/10 text-emerald-100' : reservation.status === 'rejected' ? 'border-red-300/20 bg-red-300/10 text-red-100' : 'border-white/10 bg-white/8 text-white/70'}>
                        {reservation.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap items-center gap-2">
                        <Select value={reservation.status} onChange={(event) => handleStatus(reservation._id, event.target.value as AdminReservation['status'])} className="min-w-[140px]" aria-label="Change reservation status">
                          {statuses.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </Select>
                        <Button variant="outline" onClick={() => handleDelete(reservation._id)}>Delete</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
