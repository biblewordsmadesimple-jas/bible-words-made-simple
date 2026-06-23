import { type ReactNode } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'

type AnimationVariant = 'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'scale' | 'stagger'

interface ScrollRevealProps {
  children: ReactNode
  variant?: AnimationVariant
  delay?: number
  staggerChildren?: string
  className?: string
  style?: React.CSSProperties
}

export function ScrollReveal({
  children,
  variant = 'slide-up',
  delay = 0,
  staggerChildren,
  className,
  style,
}: ScrollRevealProps) {
  const ref = useScrollReveal<HTMLDivElement>({ variant, delay, staggerChildren })

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
