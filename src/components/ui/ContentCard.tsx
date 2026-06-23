import { Link } from 'react-router-dom'

type CardSize = 'standard' | 'horizontal' | 'large'

interface ContentCardProps {
  title: string
  description: string
  image?: string
  tag?: string
  to?: string
  size?: CardSize
}

export function ContentCard({ title, description, image, tag, to, size = 'standard' }: ContentCardProps) {
  const isHorizontal = size === 'horizontal'

  const card = (
    <div style={{
      backgroundColor: '#fff',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
      transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      display: isHorizontal ? 'flex' : 'block',
      height: '100%',
    }}
    onMouseEnter={e => {
      const el = e.currentTarget as HTMLElement
      el.style.boxShadow = '0 8px 30px rgba(0,0,0,0.13)'
      el.style.transform = 'translateY(-3px)'
    }}
    onMouseLeave={e => {
      const el = e.currentTarget as HTMLElement
      el.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)'
      el.style.transform = 'translateY(0)'
    }}
    >
      {/* Image */}
      {image && (
        <div style={{
          overflow: 'hidden',
          flexShrink: 0,
          width: isHorizontal ? '200px' : '100%',
          height: isHorizontal ? '100%' : size === 'large' ? '280px' : '200px',
          backgroundColor: 'var(--color-cream-dark)',
        }}>
          <img
            src={image}
            alt={title}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)' }}
          />
        </div>
      )}

      {/* No image placeholder */}
      {!image && (
        <div style={{
          height: size === 'large' ? '280px' : '200px',
          backgroundColor: 'var(--color-cream-dark)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--color-gold)', opacity: 0.3 }}>✦</span>
        </div>
      )}

      {/* Content */}
      <div style={{ padding: size === 'large' ? '32px' : '24px', flex: 1 }}>
        {tag && (
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
            display: 'block',
            marginBottom: '8px',
          }}>
            {tag}
          </span>
        )}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: size === 'large' ? '1.5rem' : '1.1rem',
          fontWeight: 700,
          color: 'var(--color-navy)',
          marginBottom: '10px',
          lineHeight: 1.3,
        }}>
          {title}
        </h3>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.875rem',
          color: 'var(--color-text-muted)',
          lineHeight: 1.7,
        }}>
          {description}
        </p>
        {to && (
          <span style={{
            display: 'inline-block',
            marginTop: '16px',
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--color-gold)',
            letterSpacing: '0.05em',
          }}>
            Read more →
          </span>
        )}
      </div>
    </div>
  )

  if (to) {
    return <Link to={to} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>{card}</Link>
  }

  return card
}
