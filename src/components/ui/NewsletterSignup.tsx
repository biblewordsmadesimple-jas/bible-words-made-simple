import { useState } from 'react'
import { CTAButton } from './CTAButton'

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <div style={{
      backgroundColor: 'var(--color-navy)',
      borderRadius: '12px',
      padding: '48px',
      textAlign: 'center',
    }}>
      {submitted ? (
        <div>
          <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>✉️</div>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            color: '#fff',
            marginBottom: '8px',
          }}>
            You're in!
          </h3>
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
            Thank you for joining. Check your inbox soon.
          </p>
        </div>
      ) : (
        <>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
            display: 'block',
            marginBottom: '10px',
          }}>
            Stay Connected
          </span>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            color: '#fff',
            marginBottom: '8px',
          }}>
            Get Weekly Bible Words
          </h3>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            color: 'rgba(255,255,255,0.7)',
            marginBottom: '28px',
          }}>
            Simple devotionals and word studies delivered to your inbox every week.
          </p>
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px', maxWidth: '440px', margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{
                flex: 1,
                minWidth: '220px',
                padding: '14px 18px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: '#fff',
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                outline: 'none',
              }}
            />
            <CTAButton variant="light">Subscribe</CTAButton>
          </form>
        </>
      )}
    </div>
  )
}
