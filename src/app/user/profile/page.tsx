'use client'

import { useEffect, useState } from 'react'
import { changePassword, getCurrentUser, updateProfile } from '@/src/lib/dashboard-api'
import type { User } from '@/src/lib/dashboard-types'

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState({ name: '', email: '', phone: '', avatar: '' })
  const [password, setPassword] = useState({ currentPassword: '', newPassword: '' })
  const [loading, setLoading] = useState(true)
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const loadUser = async () => {
      try {
        const { data } = await getCurrentUser()
        if (!active) return

        const resolvedUser = data.user ?? null
        setUser(resolvedUser)
        setProfile({
          name: resolvedUser?.name ?? '',
          email: resolvedUser?.email ?? '',
          phone: resolvedUser?.phone ?? '',
          avatar: resolvedUser?.avatar ?? '',
        })
      } catch {
        if (active) setError('Unable to load your profile.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadUser()

    return () => {
      active = false
    }
  }, [])

  const handleProfileSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setSavingProfile(true)

    try {
      const { data } = await updateProfile(profile)
      setUser(data.user ?? null)
      setMessage('Profile updated successfully.')
    } catch {
      setError('Unable to update your profile.')
    } finally {
      setSavingProfile(false)
    }
  }

  const handlePasswordSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setSavingPassword(true)

    try {
      await changePassword(password.currentPassword, password.newPassword)
      setPassword({ currentPassword: '', newPassword: '' })
      setMessage('Password changed successfully.')
    } catch {
      setError('Unable to change password.')
    } finally {
      setSavingPassword(false)
    }
  }

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'A'

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-300">Profile</p>
        <h1 className="mt-3 font-serif text-4xl text-white">Update your account details</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 sm:text-base">
          Manage identity, phone number, avatar, and password from one place with validation and secure backend updates.
        </p>
      </section>

      {message ? <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">{message}</div> : null}
      {error ? <div className="rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-amber-400 text-2xl font-semibold text-black">
              {loading ? '...' : initials}
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-white/40">Profile card</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{user?.name ?? 'Loading profile'}</h2>
              <p className="mt-1 text-sm text-white/60">{user?.email ?? 'Fetching secure profile data...'}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 rounded-[1.5rem] border border-white/10 bg-black/20 p-5 text-sm text-white/68">
            <p>Use this panel to keep reservation contact details synced.</p>
            <p>Password changes require your current password for security.</p>
          </div>
        </div>

        <div className="grid gap-6">
          <form onSubmit={handleProfileSubmit} className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Edit profile</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" value={profile.name} onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))} />
              <Field label="Email" type="email" value={profile.email} onChange={(event) => setProfile((current) => ({ ...current, email: event.target.value }))} />
              <Field label="Phone" value={profile.phone} onChange={(event) => setProfile((current) => ({ ...current, phone: event.target.value }))} />
              <Field label="Avatar URL" value={profile.avatar} onChange={(event) => setProfile((current) => ({ ...current, avatar: event.target.value }))} />
            </div>
            <button disabled={savingProfile || loading} className="mt-6 w-full rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60">
              {savingProfile ? 'Saving profile...' : 'Save profile'}
            </button>
          </form>

          <form onSubmit={handlePasswordSubmit} className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Change password</h2>
            <div className="mt-6 grid gap-4">
              <Field label="Current password" type="password" value={password.currentPassword} onChange={(event) => setPassword((current) => ({ ...current, currentPassword: event.target.value }))} />
              <Field label="New password" type="password" value={password.newPassword} onChange={(event) => setPassword((current) => ({ ...current, newPassword: event.target.value }))} />
            </div>
            <button disabled={savingPassword || loading} className="mt-6 w-full rounded-2xl border border-white/10 bg-white/6 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60">
              {savingPassword ? 'Updating password...' : 'Update password'}
            </button>
          </form>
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
