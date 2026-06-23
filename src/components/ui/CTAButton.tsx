import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'light'

interface CTAButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  to?: string
  href?: string
  onClick?: () => void
  fullWidth?: boolean
}

const styles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: 'var(--color-gold)',
    color: '#fff',
    border: '2px solid var(--color-gold)',
  },
  secondary: {
    backgroundColor: 'transparent',
    color: 'var(--color-navy)',
    border: '2px solid var(--color-navy)',
  },
  light: {
    backgroundColor: 'transparent',
    color: '#fff',
    border: '2px solid var(--color-gold)',
  },
}

const hoverStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: { backgroundColor: '#96763F', borderColor: '#96763F' },
  secondary: { backgroundColor: 'var(--color-navy)', color: '#fff' },
  light: { backgroundColor: 'var(--color-gold)', color: '#fff' },
}

export function CTAButton({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
  fullWidth = false,
}: CTAButtonProps) {
  const baseStyle: React.CSSProperties = {
    ...styles[variant],
    fontFamily: 'var(--font-body)',
    fontSize: '0.875rem',
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    padding: '14px 32px',
    borderRadius: '4px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'all 0.25s ease',
    width: fullWidth ? '100%' : 'auto',
    textAlign: 'center',
  }

  const handleEnter = (e: React.MouseEvent<HTMLElement>) => {
    Object.assign((e.currentTarget as HTMLElement).style, hoverStyles[variant])
  }
  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    Object.assign((e.currentTarget as HTMLElement).style, styles[variant])
  }

  if (to) {
    return (
      <Link to={to} style={baseStyle} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} style={baseStyle} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
        {children}
      </a>
    )
  }

  return (
    <button style={baseStyle} onClick={onClick} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      {children}
    </button>
  )
}
