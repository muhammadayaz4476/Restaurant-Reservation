import { Suspense } from 'react'
import ResetPasswordClient from './reset-password-client'

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#08090d] px-6 py-16 text-white">
          <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-white/60 backdrop-blur-xl">
            Loading password reset form...
          </div>
        </div>
      }
    >
      <ResetPasswordClient />
    </Suspense>
  )
}