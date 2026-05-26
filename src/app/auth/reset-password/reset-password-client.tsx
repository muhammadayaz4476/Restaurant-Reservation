'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import AuthShell from '@/src/components/auth/auth-shell'
import { getErrorMessage, resetPassword } from '@/src/lib/dashboard-api'

export default function ResetPasswordClient() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token') || ''
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { data } = await resetPassword(token, password)
      setMessage(data.message || 'Password reset successful.')
    } catch (error) {
      setMessage(getErrorMessage(error, 'Reset failed.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      eyebrow="Reset password"
      title="Choose a new password and continue securely."
      description="Reset links are short-lived and tied to your account so you can recover access without exposing the panel."
    >
      <div>
        <h1 className="text-3xl font-semibold text-white">Reset password</h1>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="New password" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-amber-300/60" />
          <button disabled={loading || !token} className="rounded-2xl bg-amber-400 px-4 py-3 font-semibold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Resetting...' : 'Reset password'}
          </button>
        </form>

        {!token ? <p className="mt-4 text-sm text-red-200">Missing token in URL.</p> : null}
        <div className="mt-6 flex items-center justify-between text-sm text-white/60">
          <Link href="/auth/login" className="transition hover:text-white">Back to login</Link>
          <Link href="/auth/forgot-password" className="text-amber-200 transition hover:text-amber-100">Send another link</Link>
        </div>

        {message ? <p className="mt-4 text-sm text-white/75">{message}</p> : null}
      </div>
    </AuthShell>
  )
}