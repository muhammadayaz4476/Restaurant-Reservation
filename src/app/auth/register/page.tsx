"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AuthShell from '@/src/components/auth/auth-shell'
import { getErrorMessage, signup } from '@/src/lib/dashboard-api'

export default function SignupPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' })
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
      await signup(formData)
      setMessage('Signup successful.')
      router.replace('/user/dashboard')
    } catch (error) {
      setMessage(getErrorMessage(error, 'Signup failed.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      eyebrow="Create account"
      title="Start your guest profile in under a minute."
      description="Register once, then use the same secure dashboard for reservations, menu feedback, and service notifications."
    >
      <div>
        <h1 className="text-3xl font-semibold text-white">Sign up</h1>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <Field name="name" value={formData.name} onChange={handleChange} placeholder="Full name" />
          <Field name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email" />
          <Field name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
          <Field name="password" value={formData.password} onChange={handleChange} type="password" placeholder="Password" />
          <button disabled={loading} className="rounded-2xl bg-amber-400 px-4 py-3 font-semibold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-white/60">
          <Link href="/auth/login" className="transition hover:text-white">Already have an account?</Link>
          <Link href="/auth/forgot-password" className="text-amber-200 transition hover:text-amber-100">Need a reset?</Link>
        </div>

        {message ? <p className="mt-4 text-sm text-white/75">{message}</p> : null}
      </div>
    </AuthShell>
  )
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-amber-300/60" />
}