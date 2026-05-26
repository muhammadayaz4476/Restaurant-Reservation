'use client'

import { useState } from 'react'
import { adminGetError, sendPromotionalEmail } from '@/src/lib/admin-api'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Textarea } from '@/src/components/ui/textarea'

export default function AdminEmailsPage() {
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setFeedback('')
    setError('')

    try {
      const { data } = await sendPromotionalEmail({ subject, message })
      setFeedback(`Message sent to ${data.recipients ?? 0} recipients.`)
      setSubject('')
      setMessage('')
    } catch (requestError) {
      setError(adminGetError(requestError, 'Unable to send email campaign.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Promotional email manager</CardTitle>
        <CardDescription>Send a campaign to all non-banned users through the backend mailer.</CardDescription>
      </CardHeader>
      <CardContent>
        {feedback ? <div className="mb-4 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">{feedback}</div> : null}
        {error ? <div className="mb-4 rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100">{error}</div> : null}
        <form onSubmit={handleSubmit} className="grid gap-4">
          <Input value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Email subject" />
          <Textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={8} placeholder="Promotional message HTML or plain text" />
          <Button type="submit" disabled={loading}>{loading ? 'Sending...' : 'Send promotional email'}</Button>
        </form>
      </CardContent>
    </Card>
  )
}
