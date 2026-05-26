"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AuthShell from '@/src/components/auth/auth-shell'
import { getErrorMessage, login } from '@/src/lib/dashboard-api'

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { data } = await login(formData)
      setMessage('Login successful.')
      router.replace(data.user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard')
    } catch (error) {
      setMessage(getErrorMessage(error, 'Login failed.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      eyebrow="Authentication"
      title="Sign in to manage your reservation experience."
      description="Use your secure session to access reservations, menu browsing, reviews, notifications, and your guest profile."
    >
      <div>
        <h1 className="text-3xl font-semibold text-white">Login</h1>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <Field name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email" />
          <Field name="password" value={formData.password} onChange={handleChange} type="password" placeholder="Password" />
          <button disabled={loading} className="rounded-2xl bg-amber-400 px-4 py-3 font-semibold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-white/60">
          <Link href="/auth/forgot-password" className="text-amber-200 transition hover:text-amber-100">Forgot password?</Link>
          <Link href="/auth/register" className="transition hover:text-white">Create an account</Link>
        </div>

        {message ? <p className="mt-4 text-sm text-white/75">{message}</p> : null}
      </div>
    </AuthShell>
  )
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-amber-300/60" />
}