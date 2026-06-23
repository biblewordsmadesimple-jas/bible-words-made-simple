import { ScrollReveal } from '../components/layout/ScrollReveal'
import { CTAButton } from '../components/ui/CTAButton'
import { SectionHeader } from '../components/ui/SectionHeader'
import { ContentCard } from '../components/ui/ContentCard'
import { NewsletterSignup } from '../components/ui/NewsletterSignup'
import { devotionals, resources, products } from '../data/content'
import { images } from '../data/images'

export function Home() {
  return (
    <main>
      {/* HERO */}
      <section style={{
        backgroundColor: 'var(--color-navy)',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        padding: '100px 24px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <ScrollReveal variant="slide-right">
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '16px' }}>
              For New Believers
            </span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, color: '#fff', lineHeight: 1.15, marginBottom: '24px' }}>
              God's Word, Made{' '}
              <span style={{ color: 'var(--color-gold)', fontStyle: 'italic' }}>Simple</span>{' '}
              for You.
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, marginBottom: '36px', maxWidth: '480px' }}>
              Discover the meaning behind Bible words in plain language. No theology degree required — just a heart that wants to know God better.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <CTAButton to="/bible-dictionary" variant="primary">Explore the Dictionary</CTAButton>
              <CTAButton to="/devotionals" variant="light">Read Devotionals</CTAButton>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slide-left" delay={0.2}>
            <div style={{ borderRadius: '12px', overflow: 'hidden', position: 'relative', aspectRatio: '4/3' }}>
              <img
                src={images.hero}
                alt="Open Bible with light"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {/* Overlay card */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                right: '20px',
                backgroundColor: 'rgba(27,43,75,0.92)',
                borderRadius: '8px',
                padding: '20px 24px',
                border: '1px solid rgba(176,141,87,0.4)',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--color-gold)', display: 'block', marginBottom: '6px' }}>Word of the Week</span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>Grace</h2>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                  Unmerited favor from God — receiving blessings we do not deserve.
                </p>
                <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--color-gold)', fontSize: '0.75rem', display: 'block', marginTop: '8px' }}>— Ephesians 2:8</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
        <style>{`@media (max-width: 768px) { section > div { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* SEARCH */}
      <section style={{ padding: '60px 24px', backgroundColor: 'var(--color-cream-dark)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <ScrollReveal>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--color-navy)', marginBottom: '24px' }}>
              Search for a Bible Word
            </h2>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <input
                type="text"
                placeholder="e.g. Sanctification, Covenant, Redemption..."
                style={{
                  flex: 1,
                  padding: '14px 20px',
                  borderRadius: '4px',
                  border: '1px solid rgba(27,43,75,0.2)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  backgroundColor: '#fff',
                }}
              />
              <CTAButton>Search</CTAButton>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {['Grace', 'Repentance', 'Sanctification', 'Atonement', 'Covenant'].map(word => (
                <span key={word} style={{
                  padding: '6px 14px',
                  borderRadius: '999px',
                  border: '1px solid var(--color-gold)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  color: 'var(--color-navy)',
                  cursor: 'pointer',
                }}>
                  {word}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ScrollReveal>
            <SectionHeader label="Browse by Topic" title="Find Words That Matter to You" description="From salvation to prayer, explore Bible words organized by the themes most meaningful to new believers." />
          </ScrollReveal>
          <ScrollReveal variant="stagger" staggerChildren=".cat-card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
              {['Salvation', 'Christian Living', 'Prayer', 'Bible Terms', "God's Nature", 'End Times'].map((cat, i) => (
                <div key={cat} className="cat-card" style={{
                  backgroundColor: '#fff', borderRadius: '8px', padding: '28px 20px', textAlign: 'center',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.06)', cursor: 'pointer', border: '1px solid transparent', transition: 'all 0.25s',
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--color-gold)'; el.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'transparent'; el.style.transform = 'translateY(0)' }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{['✝️','🌱','🙏','📖','👑','⭐'][i]}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--color-navy)', fontWeight: 600 }}>{cat}</h3>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* DEVOTIONALS */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream-dark)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
              <SectionHeader label="Devotionals" title="Words That Feed Your Soul" align="left" />
              <CTAButton to="/devotionals" variant="secondary">View All</CTAButton>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="stagger" staggerChildren=".dev-card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {devotionals.map(d => (
                <div key={d.id} className="dev-card">
                  <ContentCard title={d.title} description={d.description} tag={d.tag} to="/devotionals" image={d.image} />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SCRIPTURE BANNER */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-navy)', textAlign: 'center' }}>
        <ScrollReveal variant="fade">
          <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '0.9rem', color: 'var(--color-gold)', display: 'block', marginBottom: '20px' }}>This Week's Verse</span>
          <blockquote style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 3vw, 1.75rem)', color: '#fff', fontStyle: 'italic', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 20px' }}>
            "For <span style={{ color: 'var(--color-gold)' }}>it is by grace</span> you have been saved, through faith — and this is not from yourselves, <span style={{ color: 'var(--color-gold)' }}>it is the gift of God</span>."
          </blockquote>
          <cite style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', fontStyle: 'normal' }}>— Ephesians 2:8</cite>
        </ScrollReveal>
      </section>

      {/* RESOURCES */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ScrollReveal>
            <SectionHeader label="Free Resources" title="Tools to Help You Study" description="Download free guides, printables, and study tools to help you grow in your understanding of Scripture." />
          </ScrollReveal>
          <ScrollReveal variant="stagger" staggerChildren=".res-card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
              {resources.map(r => (
                <div key={r.id} className="res-card">
                  <ContentCard title={r.title} description={r.description} tag={r.tag} image={r.image} />
                </div>
              ))}
            </div>
          </ScrollReveal>
          <div style={{ textAlign: 'center' }}>
            <CTAButton to="/resources" variant="secondary">See All Resources</CTAButton>
          </div>
        </div>
      </section>

      {/* SHOP */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream-dark)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
              <SectionHeader label="Digital Shop" title="Devotionals & eBooks" align="left" />
              <CTAButton to="/shop" variant="secondary">Visit Shop</CTAButton>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="stagger" staggerChildren=".shop-card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {products.map(p => (
                <div key={p.id} className="shop-card">
                  <ContentCard title={p.title} description={p.description} tag={p.tag} image={p.image} />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <ScrollReveal variant="scale">
            <NewsletterSignup />
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
