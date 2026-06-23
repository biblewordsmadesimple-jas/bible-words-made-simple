import { ScrollReveal } from '../components/layout/ScrollReveal'
import { ContentCard } from '../components/ui/ContentCard'
import { NewsletterSignup } from '../components/ui/NewsletterSignup'
import { resources } from '../data/content'

export function Resources() {
  return (
    <main>
      <section style={{ backgroundColor: 'var(--color-navy)', padding: '100px 24px 60px', textAlign: 'center' }}>
        <ScrollReveal variant="fade">
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '12px' }}>Home / Resources</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', marginBottom: '16px' }}>Free Resources</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.7)', fontSize: '1rem', maxWidth: '520px', margin: '0 auto' }}>
            Free guides, printables, and study tools to deepen your walk with God.
          </p>
        </ScrollReveal>
      </section>
      <section style={{ padding: '60px 24px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ScrollReveal variant="stagger" staggerChildren=".res-card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
              {resources.map(r => (
                <div key={r.id} className="res-card">
                  <ContentCard title={r.title} description={r.description} tag={r.tag} image={r.image} />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
      <section style={{ padding: '60px 24px', backgroundColor: 'var(--color-cream-dark)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}><NewsletterSignup /></div>
      </section>
    </main>
  )
}
