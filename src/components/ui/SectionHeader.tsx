interface SectionHeaderProps {
  label?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  light?: boolean
}

export function SectionHeader({ label, title, description, align = 'center', light = false }: SectionHeaderProps) {
  return (
    <div style={{ textAlign: align, marginBottom: '48px' }}>
      {label && (
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.75rem',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--color-gold)',
          display: 'block',
          marginBottom: '10px',
        }}>
          {label}
        </span>
      )}
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
        fontWeight: 700,
        color: light ? '#fff' : 'var(--color-navy)',
        lineHeight: 1.25,
        marginBottom: description ? '16px' : 0,
      }}>
        {title}
      </h2>
      {description && (
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '1rem',
          color: light ? 'rgba(255,255,255,0.75)' : 'var(--color-text-muted)',
          maxWidth: '600px',
          margin: align === 'center' ? '0 auto' : '0',
          lineHeight: 1.7,
        }}>
          {description}
        </p>
      )}
    </div>
  )
}
