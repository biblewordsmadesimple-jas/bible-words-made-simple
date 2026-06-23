import { ScrollReveal } from '../components/layout/ScrollReveal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { images } from '../data/images'

const beliefs = [
  { icon: '✝️', title: 'The Bible', text: 'We believe the Bible is the inspired, authoritative Word of God — the final guide for faith and life.' },
  { icon: '👑', title: 'The Trinity', text: 'We believe in one God eternally existing in three persons: Father, Son, and Holy Spirit.' },
  { icon: '🙌', title: 'Salvation by Grace', text: 'We believe salvation is by grace alone, through faith alone, in Christ alone.' },
  { icon: '🕊️', title: 'The Holy Spirit', text: 'We believe the Holy Spirit indwells every believer, empowering them to live a life pleasing to God.' },
  { icon: '🌿', title: 'The Church', text: 'We believe in the universal Church — all those who have placed their faith in Jesus Christ.' },
  { icon: '⭐', title: 'The Second Coming', text: 'We believe in the literal, bodily return of Jesus Christ to establish His eternal kingdom.' },
]

export function About() {
  return (
    <main>
      {/* Header with background image */}
      <section style={{
        backgroundColor: 'var(--color-navy)',
        padding: '100px 24px 60px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${images.story})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
        }} />
        <ScrollReveal variant="fade">
          <div style={{ position: 'relative', zIndex: 1 }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '12px' }}>Home / About</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff' }}>About Us</h1>
          </div>
        </ScrollReveal>
      </section>

      {/* Our Story */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <ScrollReveal variant="slide-right">
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '12px' }}>Our Story</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '20px', lineHeight: 1.2 }}>
              Making God's Word Accessible to Every New Believer
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '16px' }}>
              Bible Words Made Simple started from a personal place — sitting with new Christians who loved God but felt lost whenever they opened their Bibles. Words like "sanctification," "atonement," and "justification" filled the pages, but felt far removed from everyday life.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
              We believe understanding God's Word should not require a seminary degree. Every believer deserves the joy of reading Scripture and actually understanding what it says.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="slide-left">
            <div style={{ borderRadius: '12px', overflow: 'hidden', aspectRatio: '4/3' }}>
              <img src={images.story} alt="Community worship" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </ScrollReveal>
        </div>
        <style>{`@media (max-width: 768px) { section > div { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* Meet the Founder */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream-dark)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <ScrollReveal variant="slide-right">
            <div style={{ borderRadius: '12px', overflow: 'hidden', aspectRatio: '3/4', maxHeight: '480px' }}>
              <img src={images.founder} alt="Founder" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </ScrollReveal>
          <ScrollReveal variant="slide-left">
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '12px' }}>Meet the Founder</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '16px' }}>
              A Heart for New Believers
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '14px' }}>
              Bible Words Made Simple was founded out of a deep desire to help people who are just starting their journey with God. After years of discipling new believers and watching them struggle with unfamiliar Bible language, this ministry was born.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
              The goal has always been simple: make the Word of God feel like home for everyone who opens it.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Statement of Faith */}
      <section style={{ padding: '80px 24px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ScrollReveal>
            <SectionHeader label="What We Believe" title="Our Statement of Faith" />
          </ScrollReveal>
          <ScrollReveal variant="stagger" staggerChildren=".belief-card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {beliefs.map(b => (
                <div key={b.title} className="belief-card" style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '28px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
                  <span style={{ fontSize: '1.75rem', display: 'block', marginBottom: '12px' }}>{b.icon}</span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '8px' }}>{b.title}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>{b.text}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
