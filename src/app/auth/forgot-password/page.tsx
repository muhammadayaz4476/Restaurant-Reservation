"use client"

import { useState } from 'react'
import Link from 'next/link'
import AuthShell from '@/src/components/auth/auth-shell'
import { forgotPassword, getErrorMessage } from '@/src/lib/dashboard-api'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { data } = await forgotPassword(email)
      setMessage(data.message || 'Reset email sent.')
    } catch (error) {
      setMessage(getErrorMessage(error, 'Request failed.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      eyebrow="Password recovery"
      title="Restore access without exposing your session."
      description="We send a reset link to your inbox so you can set a new password and get back into the dashboard safely."
    >
      <div>
        <h1 className="text-3xl font-semibold text-white">Forgot password</h1>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-amber-300/60" />
          <button disabled={loading} className="rounded-2xl bg-amber-400 px-4 py-3 font-semibold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-white/60">
          <Link href="/auth/login" className="transition hover:text-white">Back to login</Link>
          <Link href="/auth/register" className="text-amber-200 transition hover:text-amber-100">Create account</Link>
        </div>

        {message ? <p className="mt-4 text-sm text-white/75">{message}</p> : null}
      </div>
    </AuthShell>
  )
}