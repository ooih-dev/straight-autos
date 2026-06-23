'use client'
import { useEffect, useState } from 'react'

interface MasterclassCountdownProps {
  targetDate: string // ISO date string, e.g. "2026-08-01T20:00:00"
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calcTimeLeft(targetDate: string): TimeLeft | null {
  const diff = new Date(targetDate).getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function MasterclassCountdown({ targetDate }: MasterclassCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTimeLeft(calcTimeLeft(targetDate))
    const timer = setInterval(() => {
      const t = calcTimeLeft(targetDate)
      setTimeLeft(t)
      if (!t) clearInterval(timer)
    }, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  if (timeLeft === null) {
    return (
      <div className="text-center" style={{ color: 'var(--gold)' }}>
        <p className="text-xl font-bold uppercase tracking-widest">Anmeldung läuft!</p>
      </div>
    )
  }

  const units = [
    { label: 'Tage', value: timeLeft.days },
    { label: 'Stunden', value: timeLeft.hours },
    { label: 'Minuten', value: timeLeft.minutes },
    { label: 'Sekunden', value: timeLeft.seconds },
  ]

  return (
    <div className="flex gap-4 justify-center flex-wrap">
      {units.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-col items-center"
          style={{ minWidth: 72 }}
        >
          <div
            className="text-4xl md:text-5xl font-black tabular-nums"
            style={{
              color: 'var(--gold)',
              fontFamily: 'var(--font-display), sans-serif',
              letterSpacing: '0.04em',
              background: '#161616',
              border: '1px solid var(--gold-dark)',
              borderRadius: 8,
              padding: '12px 16px',
              minWidth: 72,
              textAlign: 'center',
            }}
          >
            {pad(value)}
          </div>
          <span className="text-xs uppercase tracking-widest mt-2" style={{ color: '#888' }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}
