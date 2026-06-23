'use client'

import { useState } from 'react'
import Image from 'next/image'

const MERCH_IMAGES: Record<string, string> = {
  'merch-trikot': '/merch/trikot.jpg',
  'merch-basketball-shirt': '/merch/basketball.jpg',
  'merch-feuerzeug': '/merch/clipper.webp',
  'merch-grinder': '/merch/grinder.jpg',
  'merch-papers': '/merch/papers.webp',
  'merch-rolling-tray': '/merch/rolling_tray.jpg',
  'merch-snapback-cap': '/merch/snapback-cap.png',
}

const EQUIPMENT_IMAGES: Record<string, string> = {
  'led-100w': '/equipment/led-100.png',
  'led-300w': '/equipment/led-300.png',
  'led-600w': '/equipment/led-600.png',
  'led-1000w': '/equipment/led-1000.png',
  'zelt-60x60': '/equipment/zelt-60.png',
  'zelt-80x80': '/equipment/zelt-80.png',
  'zelt-100x100': '/equipment/zelt-100.png',
  'zelt-120x120': '/equipment/zelt-120.png',
  'abluft-set-100': '/equipment/abluft-set-100.png',
  'abluft-set-125': '/equipment/abluft-set-125.png',
  'ventilator-clip': '/equipment/ventilator.png',
  'erde-lightmix': '/equipment/erde-lightmix.png',
  'erde-allmix': '/equipment/erde-allmix.png',
  'erde-biosoil': '/equipment/erde-biosoil.png',
  'erde-coco': '/equipment/erde-coco.png',
  'duenger-basis': '/equipment/duenger-basis.png',
  'duenger-bio': '/equipment/duenger-bio.png',
  'duenger-pro': '/equipment/duenger-pro.png',
  'cal-mag': '/equipment/calmag.png',
  'booster': '/equipment/booster.png',
  'anzucht-set': '/equipment/anzucht-set.png',
  'jiffys-50': '/equipment/jiffys.png',
  'bundle-starter': '/equipment/bundle-starter.png',
  'bundle-grower': '/equipment/bundle-grower.png',
  'bundle-pro': '/equipment/bundle-pro.png',
  'bundle-master': '/equipment/bundle-master.png',
}

function GoldPlaceholder() {
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: '#0d0d08' }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2-8 9"
          stroke="rgba(224,178,58,0.55)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M12 11C10 9 8 9 6 10"
          stroke="rgba(224,178,58,0.35)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  )
}

export default function ProductThumb({
  slug,
  name,
  sizes = '64px',
}: {
  slug: string
  name: string
  sizes?: string
}) {
  const [failed, setFailed] = useState(false)

  if (slug.startsWith('merch-')) {
    const src = MERCH_IMAGES[slug]
    if (!src || failed) return <GoldPlaceholder />
    return (
      <Image
        src={src}
        alt={name}
        fill
        className="object-cover"
        sizes={sizes}
        onError={() => setFailed(true)}
      />
    )
  }

  const equipSrc = EQUIPMENT_IMAGES[slug]
  if (equipSrc) {
    if (failed) return <GoldPlaceholder />
    return (
      <Image
        src={equipSrc}
        alt={name}
        fill
        className="object-contain"
        sizes={sizes}
        onError={() => setFailed(true)}
      />
    )
  }

  if (!failed) {
    return (
      <Image
        src={`/strains/strain_${slug}.png`}
        alt={name}
        fill
        className="object-cover"
        sizes={sizes}
        onError={() => setFailed(true)}
      />
    )
  }

  return <GoldPlaceholder />
}
