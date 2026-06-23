import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import emailjs from '@emailjs/browser'
import { ScrollReveal } from '../components/layout/ScrollReveal'
import { CTAButton } from '../components/ui/CTAButton'
import { EMAILJS_CONFIG } from '../lib/emailjs'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Please enter a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type FormData = z.infer<typeof schema>

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: '4px',
  border: '1px solid rgba(27,43,75,0.2)',
  fontFamily: 'var(--font-body)',
  fontSize: '0.9rem',
  outline: 'none',
  backgroundColor: '#fff',
  transition: 'border-color 0.2s',
  boxSizing: 'border-box',
}

const errorStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: '0.75rem',
  color: '#c0392b',
  marginTop: '4px',
  display: 'block',
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sendError, setSendError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setSendError('')

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      )
      setSubmitted(true)
    } catch (err) {
      setSendError('Something went wrong. Please try again or reach us on social media.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <section style={{ backgroundColor: 'var(--color-navy)', padding: '100px 24px 60px', textAlign: 'center' }}>
        <ScrollReveal variant="fade">
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '12px' }}>Home / Contact</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', marginBottom: '16px' }}>Get in Touch</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.7)', fontSize: '1rem', maxWidth: '480px', margin: '0 auto' }}>
            We would love to hear from you — questions, prayer requests, or just to say hello.
          </p>
        </ScrollReveal>
      </section>

      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <ScrollReveal variant="slide-up">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '60px 0' }}>
                <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🙏</div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--color-navy)', marginBottom: '12px' }}>Message Sent!</h2>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                  Thank you for reaching out. We will get back to you as soon as we can. God bless you!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-navy)', display: 'block', marginBottom: '6px' }}>Your Name</label>
                  <input {...register('name')} placeholder="e.g. Maria Santos" style={inputStyle} />
                  {errors.name && <span style={errorStyle}>{errors.name.message}</span>}
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-navy)', display: 'block', marginBottom: '6px' }}>Email Address</label>
                  <input {...register('email')} type="email" placeholder="you@email.com" style={inputStyle} />
                  {errors.email && <span style={errorStyle}>{errors.email.message}</span>}
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-navy)', display: 'block', marginBottom: '6px' }}>Subject</label>
                  <input {...register('subject')} placeholder="e.g. Prayer Request, Question about a Word" style={inputStyle} />
                  {errors.subject && <span style={errorStyle}>{errors.subject.message}</span>}
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-navy)', display: 'block', marginBottom: '6px' }}>Message</label>
                  <textarea {...register('message')} rows={6} placeholder="Write your message here..." style={{ ...inputStyle, resize: 'vertical' }} />
                  {errors.message && <span style={errorStyle}>{errors.message.message}</span>}
                </div>

                {sendError && (
                  <div style={{ backgroundColor: '#fdf0ef', border: '1px solid #e74c3c', borderRadius: '4px', padding: '12px 16px', fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: '#c0392b' }}>
                    {sendError}
                  </div>
                )}

                <CTAButton onClick={handleSubmit(onSubmit)} variant="primary" fullWidth>
                  {loading ? 'Sending...' : 'Send Message'}
                </CTAButton>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>

      <section style={{ padding: '60px 24px 80px', backgroundColor: 'var(--color-cream-dark)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--color-navy)', textAlign: 'center', marginBottom: '36px' }}>Other Ways to Connect</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {[
              { icon: '📘', title: 'Facebook', text: 'Follow Bible Words Made Simple on Facebook for daily word posts.' },
              { icon: '📸', title: 'Instagram', text: 'Daily Scripture graphics and word cards on Instagram.' },
              { icon: '🙏', title: 'Prayer Request', text: "Send us your prayer request — we'd be honored to pray with you." },
            ].map(c => (
              <div key={c.title} style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '28px', textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
                <span style={{ fontSize: '2rem', display: 'block', marginBottom: '12px' }}>{c.icon}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '8px' }}>{c.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
