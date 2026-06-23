'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart-context'

interface Props {
  slug: string
  name: string
  preis: number
}

export default function AddToCartButton({ slug, name, preis }: Props) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  function handleAdd() {
    for (let i = 0; i < qty; i++) {
      addItem({ slug, name, preis })
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="flex gap-3 mb-4">
      <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
        <button
          className="text-gray-400 hover:text-white font-black w-6 transition-colors"
          onClick={() => setQty(q => Math.max(1, q - 1))}
          aria-label="Weniger"
        >
          −
        </button>
        <span className="text-white font-black w-6 text-center">{qty}</span>
        <button
          className="text-gray-400 hover:text-white font-black w-6 transition-colors"
          onClick={() => setQty(q => q + 1)}
          aria-label="Mehr"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAdd}
        className="btn-gold flex-1 py-3 rounded-lg font-black uppercase text-sm transition-all"
        style={{ background: added ? 'linear-gradient(135deg, #4ade80, #22c55e)' : undefined }}
      >
        {added ? '✓ Im Warenkorb' : 'In den Warenkorb'}
      </button>
    </div>
  )
}
