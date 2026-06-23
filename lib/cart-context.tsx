'use client'

import { createContext, useContext, useReducer, useEffect, useCallback, ReactNode } from 'react'

export interface CartItem {
  slug: string
  name: string
  preis: number
  qty: number
}

export const BONUS_CONFIG = {
  SEED_PER_EUROS: 35,       // 1 free seed per 35 €
  MYSTERY_THRESHOLD: 120,   // Mystery-Überraschung at 120 €+
  CAP_THRESHOLD: 420,       // Gratis Snapback-Cap at 420 €+
} as const

export interface AppliedVoucher {
  code: string
  discount: number
  label: string
}

interface CartState { items: CartItem[]; isMember: boolean; voucher: AppliedVoucher | null }

type CartAction =
  | { type: 'ADD'; item: Omit<CartItem, 'qty'> }
  | { type: 'REMOVE'; slug: string }
  | { type: 'UPDATE_QTY'; slug: string; qty: number }
  | { type: 'LOAD'; items: CartItem[] }
  | { type: 'CLEAR' }
  | { type: 'SET_MEMBER'; value: boolean }
  | { type: 'SET_VOUCHER'; voucher: AppliedVoucher }
  | { type: 'REMOVE_VOUCHER' }

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.slug === action.item.slug)
      if (existing) {
        return { ...state, items: state.items.map(i => i.slug === action.item.slug ? { ...i, qty: i.qty + 1 } : i) }
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.slug !== action.slug) }
    case 'UPDATE_QTY':
      if (action.qty <= 0) return { ...state, items: state.items.filter(i => i.slug !== action.slug) }
      return { ...state, items: state.items.map(i => i.slug === action.slug ? { ...i, qty: action.qty } : i) }
    case 'LOAD':
      return { ...state, items: action.items }
    case 'CLEAR':
      return { ...state, items: [], voucher: null }
    case 'SET_MEMBER':
      return { ...state, isMember: action.value }
    case 'SET_VOUCHER':
      return { ...state, voucher: action.voucher }
    case 'REMOVE_VOUCHER':
      return { ...state, voucher: null }
    default:
      return state
  }
}

interface CartContextValue {
  items: CartItem[]
  subtotal: number
  memberDiscount: number
  discountedSubtotal: number
  voucherDiscount: number
  finalTotal: number
  appliedVoucher: AppliedVoucher | null
  itemCount: number
  isMember: boolean
  toggleMember: () => void
  addItem: (item: Omit<CartItem, 'qty'>) => void
  removeItem: (slug: string) => void
  updateQty: (slug: string, qty: number) => void
  clearCart: () => void
  setVoucher: (code: string, discount: number, label: string) => void
  removeVoucher: () => void
  // Bonus fields (replaces old MILESTONES system)
  freeSeeds: number          // floor(subtotal / SEED_PER_EUROS)
  hasMystery: boolean        // subtotal >= MYSTERY_THRESHOLD
  hasCap: boolean            // subtotal >= CAP_THRESHOLD (Gratis Snapback-Cap)
  nextSeedAt: number         // next seed threshold in €
  amountToNextSeed: number   // € still needed to unlock next seed
  progressToNextSeed: number // 0–100 within current 35 € segment
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], isMember: false, voucher: null })

  useEffect(() => {
    try {
      const saved = localStorage.getItem('sa_cart')
      if (saved) dispatch({ type: 'LOAD', items: JSON.parse(saved) })
    } catch {}
    try {
      const member = localStorage.getItem('sa_member')
      if (member === 'true') dispatch({ type: 'SET_MEMBER', value: true })
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem('sa_cart', JSON.stringify(state.items))
  }, [state.items])

  useEffect(() => {
    localStorage.setItem('sa_member', String(state.isMember))
  }, [state.isMember])

  const subtotal = state.items.reduce((sum, i) => sum + i.preis * i.qty, 0)
  const itemCount = state.items.reduce((sum, i) => sum + i.qty, 0)

  const memberDiscount = state.isMember ? Math.round(subtotal * 0.10 * 100) / 100 : 0
  const discountedSubtotal = subtotal - memberDiscount

  const addItem = useCallback((item: Omit<CartItem, 'qty'>) => dispatch({ type: 'ADD', item }), [])
  const removeItem = useCallback((slug: string) => dispatch({ type: 'REMOVE', slug }), [])
  const updateQty = useCallback((slug: string, qty: number) => dispatch({ type: 'UPDATE_QTY', slug, qty }), [])
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), [])
  const toggleMember = useCallback(() => dispatch({ type: 'SET_MEMBER', value: !state.isMember }), [state.isMember])
  const setVoucher = useCallback(
    (code: string, discount: number, label: string) => dispatch({ type: 'SET_VOUCHER', voucher: { code, discount, label } }),
    []
  )
  const removeVoucher = useCallback(() => dispatch({ type: 'REMOVE_VOUCHER' }), [])

  const voucherDiscount = state.voucher ? Math.min(state.voucher.discount, discountedSubtotal) : 0
  const finalTotal = Math.max(0, discountedSubtotal - voucherDiscount)

  const freeSeeds = Math.floor(subtotal / BONUS_CONFIG.SEED_PER_EUROS)
  const hasMystery = subtotal >= BONUS_CONFIG.MYSTERY_THRESHOLD
  const hasCap = subtotal >= BONUS_CONFIG.CAP_THRESHOLD
  const nextSeedAt = (freeSeeds + 1) * BONUS_CONFIG.SEED_PER_EUROS
  const amountToNextSeed = Math.ceil(nextSeedAt - subtotal)
  const segmentStart = freeSeeds * BONUS_CONFIG.SEED_PER_EUROS
  const progressToNextSeed = Math.min(100, ((subtotal - segmentStart) / BONUS_CONFIG.SEED_PER_EUROS) * 100)

  return (
    <CartContext.Provider value={{
      items: state.items,
      subtotal,
      memberDiscount,
      discountedSubtotal,
      voucherDiscount,
      finalTotal,
      appliedVoucher: state.voucher,
      itemCount,
      isMember: state.isMember,
      toggleMember,
      addItem,
      removeItem,
      updateQty,
      clearCart,
      setVoucher,
      removeVoucher,
      freeSeeds,
      hasMystery,
      hasCap,
      nextSeedAt,
      amountToNextSeed,
      progressToNextSeed,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
