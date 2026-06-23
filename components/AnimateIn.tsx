'use client'
import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  delay?: number
  className?: string
}

export default function AnimateIn({ children, delay = 0, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect prefers-reduced-motion — no animation at all
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Progressive enhancement: only hide elements that are below the fold
    const rect = el.getBoundingClientRect()
    const alreadyVisible = rect.top < window.innerHeight - 40 && rect.bottom >= 0
    if (alreadyVisible) return

    el.classList.add('reveal-ready')

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('revealed'), delay)
          obs.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' },
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
