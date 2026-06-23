import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type AnimationVariant = 'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'scale' | 'stagger'

interface UseScrollRevealOptions {
  variant?: AnimationVariant
  delay?: number
  staggerChildren?: string
}

export function useScrollReveal<T extends HTMLElement>(
  options: UseScrollRevealOptions = {}
) {
  const { variant = 'slide-up', delay = 0, staggerChildren } = options
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1 })
      return
    }

    let fromVars: gsap.TweenVars = { opacity: 0 }
    let toVars: gsap.TweenVars = { opacity: 1, duration: 0.7, delay, ease: 'power2.out' }

    switch (variant) {
      case 'slide-up':
        fromVars = { opacity: 0, y: 40 }
        toVars = { ...toVars, y: 0 }
        break
      case 'slide-left':
        fromVars = { opacity: 0, x: -60 }
        toVars = { ...toVars, x: 0, duration: 0.8 }
        break
      case 'slide-right':
        fromVars = { opacity: 0, x: 60 }
        toVars = { ...toVars, x: 0, duration: 0.8 }
        break
      case 'scale':
        fromVars = { opacity: 0, scale: 0.95 }
        toVars = { ...toVars, scale: 1, duration: 0.8 }
        break
      case 'fade':
        fromVars = { opacity: 0 }
        toVars = { ...toVars, duration: 0.8 }
        break
      case 'stagger':
        if (staggerChildren) {
          const children = el.querySelectorAll(staggerChildren)
          gsap.fromTo(children, { opacity: 0, y: 30 }, {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          })
          return
        }
        break
    }

    gsap.fromTo(el, fromVars, {
      ...toVars,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill()
      })
    }
  }, [variant, delay, staggerChildren])

  return ref
}
