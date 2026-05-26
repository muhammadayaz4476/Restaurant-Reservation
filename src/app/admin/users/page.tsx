'use client'

import { useEffect, useState } from 'react'
import { adminGetError, getAdminUsers, toggleUserBan } from '@/src/lib/admin-api'
import type { User } from '@/src/lib/dashboard-types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Badge } from '@/src/components/ui/badge'
import { Button } from '@/src/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table'

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const { data } = await getAdminUsers()
        if (active) setUsers(data.users ?? [])
      } catch {
        if (active) setError('Unable to load users.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [])

  const handleBanToggle = async (id: string, isBanned: boolean) => {
    try {
      await toggleUserBan(id, isBanned)
      const { data } = await getAdminUsers()
      setUsers(data.users ?? [])
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to update user status.'))
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>User management</CardTitle>
        <CardDescription>View user accounts and control access through ban/unban actions.</CardDescription>
      </CardHeader>
      <CardContent>
        {error ? <div className="mb-4 rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}
        <div className="overflow-x-auto rounded-[1.5rem] border border-white/10 bg-black/15">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={5}>Loading users...</TableCell></TableRow>
              ) : users.length === 0 ? (
                <TableRow><TableCell colSpan={5}>No users found.</TableCell></TableRow>
              ) : users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-semibold text-white">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell><Badge>{user.role}</Badge></TableCell>
                  <TableCell>
                    <Badge className={user.isBanned ? 'border-red-300/20 bg-red-300/10 text-red-100' : 'border-emerald-300/20 bg-emerald-300/10 text-emerald-100'}>
                      {user.isBanned ? 'Banned' : 'Active'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant={user.isBanned ? 'default' : 'outline'} onClick={() => handleBanToggle(user.id, !user.isBanned)}>
                      {user.isBanned ? 'Unban' : 'Ban'}
                    </Button>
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
