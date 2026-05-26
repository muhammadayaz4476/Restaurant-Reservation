'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import AuthShell from '@/src/components/auth/auth-shell'
import { getErrorMessage, login } from '@/src/lib/dashboard-api'

export default function AdminLoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { data } = await login(formData)

      if (data.user?.role !== 'admin') {
        setMessage('This account does not have admin access.')
        return
      }

      router.replace('/admin/dashboard')
    } catch (error) {
      setMessage(getErrorMessage(error, 'Admin login failed.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      eyebrow="Admin access"
      title="Sign in to the restaurant control center."
      description="Use an administrator account to manage reservations, content, users, reviews, and campaigns."
    >
      <div>
        <h1 className="text-3xl font-semibold text-white">Admin login</h1>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <Field name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Admin email" />
          <Field name="password" value={formData.password} onChange={handleChange} type="password" placeholder="Password" />
          <button disabled={loading} className="rounded-2xl bg-sky-300 px-4 py-3 font-semibold text-black transition hover:bg-sky-200 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Signing in...' : 'Admin login'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-white/60">
          <Link href="/auth/login" className="transition hover:text-white">Guest login</Link>
          <Link href="/auth/forgot-password" className="text-sky-200 transition hover:text-sky-100">Reset access</Link>
        </div>

        {message ? <p className="mt-4 text-sm text-white/75">{message}</p> : null}
      </div>
    </AuthShell>
  )
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-sky-200/60" />
}
