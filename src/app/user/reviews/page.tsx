import { Suspense } from 'react'
import ReviewsClient from './reviews-client'

export default function ReviewsPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 text-sm text-white/60 backdrop-blur-xl">
          Loading reviews...
        </div>
      }
    >
      <ReviewsClient />
    </Suspense>
  )
}
