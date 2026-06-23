import { useState } from 'react'
import { ScrollReveal } from '../components/layout/ScrollReveal'
import { NewsletterSignup } from '../components/ui/NewsletterSignup'
import { dictionaryWords, categories } from '../data/content'

function WordCard({ word, pronunciation, category, definition, scripture }: typeof dictionaryWords[0]) {
  return (
    <div style={{
      backgroundColor: '#fff',
      borderRadius: '8px',
      padding: '24px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
      borderLeft: '3px solid var(--color-gold)',
      transition: 'transform 0.25s, box-shadow 0.25s',
    }}
    onMouseEnter={e => {
      const el = e.currentTarget as HTMLElement
      el.style.transform = 'translateY(-3px)'
      el.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)'
    }}
    onMouseLeave={e => {
      const el = e.currentTarget as HTMLElement
      el.style.transform = 'translateY(0)'
      el.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)'
    }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px', gap: '12px' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-navy)' }}>{word}</h3>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>{pronunciation}</span>
        </div>
        <span style={{
          padding: '4px 10px',
          borderRadius: '999px',
          backgroundColor: 'var(--color-cream-dark)',
          fontFamily: 'var(--font-body)',
          fontSize: '0.7rem',
          fontWeight: 600,
          color: 'var(--color-navy)',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>{category}</span>
      </div>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '12px' }}>{definition}</p>
      <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '0.8rem', color: 'var(--color-gold)' }}>— {scripture}</span>
    </div>
  )
}

export function BibleDictionary() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = dictionaryWords.filter(w => {
    const matchCat = activeCategory === 'All' || w.category === activeCategory
    const matchSearch = w.word.toLowerCase().includes(search.toLowerCase()) || w.definition.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <main>
      {/* Page Header */}
      <section style={{ backgroundColor: 'var(--color-navy)', padding: '100px 24px 60px', textAlign: 'center' }}>
        <ScrollReveal variant="fade">
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '12px' }}>
            Home / Bible Dictionary
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', marginBottom: '20px' }}>
            Bible Dictionary
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.7)', fontSize: '1rem', maxWidth: '520px', margin: '0 auto 28px' }}>
            Every Bible word explained in plain, everyday language — with its pronunciation, meaning, and Scripture reference.
          </p>
          <input
            type="text"
            placeholder="Search a Bible word..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: '14px 22px',
              borderRadius: '4px',
              border: 'none',
              width: '100%',
              maxWidth: '440px',
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              outline: 'none',
            }}
          />
        </ScrollReveal>
      </section>

      {/* Filter Bar */}
      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid var(--color-cream-dark)', padding: '16px 24px', position: 'sticky', top: '70px', zIndex: 50 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: '8px 18px',
              borderRadius: '999px',
              border: `1px solid ${activeCategory === cat ? 'var(--color-navy)' : 'rgba(0,0,0,0.15)'}`,
              backgroundColor: activeCategory === cat ? 'var(--color-navy)' : 'transparent',
              color: activeCategory === cat ? '#fff' : 'var(--color-text)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Word Grid */}
      <section style={{ padding: '60px 24px', backgroundColor: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>No words found.</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', marginTop: '8px' }}>Try a different search or category.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {filtered.map(w => <WordCard key={w.id} {...w} />)}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: '60px 24px', backgroundColor: 'var(--color-cream-dark)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <NewsletterSignup />
        </div>
      </section>
    </main>
  )
}
