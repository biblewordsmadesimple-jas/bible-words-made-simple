import { ScrollReveal } from '../components/layout/ScrollReveal'
import { ContentCard } from '../components/ui/ContentCard'
import { CTAButton } from '../components/ui/CTAButton'
import { products } from '../data/content'

export function Shop() {
  return (
    <main>
      <section style={{ backgroundColor: 'var(--color-navy)', padding: '100px 24px 60px', textAlign: 'center' }}>
        <ScrollReveal variant="fade">
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '12px' }}>Home / Shop</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', marginBottom: '16px' }}>Digital Shop</h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.7)', fontSize: '1rem', maxWidth: '520px', margin: '0 auto' }}>
            Devotionals, eBooks, and journals to help you go deeper in your faith.
          </p>
        </ScrollReveal>
      </section>
      <section style={{ padding: '60px 24px 80px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {products.map(p => (
              <div key={p.id} style={{ backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
                <ContentCard title={p.title} description={p.description} tag={p.tag} image={p.image} />
                <div style={{ padding: '0 24px 24px', textAlign: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-navy)', display: 'block', margin: '0 0 12px' }}>{p.price}</span>
                  <CTAButton variant="primary" fullWidth>Buy Now</CTAButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
