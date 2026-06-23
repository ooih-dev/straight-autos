import { NextResponse } from 'next/server'
import { VOUCHER_CODES } from '@/lib/voucher-codes'

export async function POST(req: Request) {
  let code: string
  let cartTotal: number
  try {
    const body = await req.json()
    code = (body.code ?? '').toString().trim().toUpperCase()
    cartTotal = Number(body.cartTotal ?? 0)
  } catch {
    return NextResponse.json({ valid: false, error: 'BAD_REQUEST' }, { status: 400 })
  }

  const voucher = VOUCHER_CODES[code]
  if (!voucher) {
    return NextResponse.json({ valid: false, error: 'INVALID_CODE' })
  }

  if (voucher.minOrder && cartTotal < voucher.minOrder) {
    return NextResponse.json({ valid: false, error: 'MIN_ORDER', minOrder: voucher.minOrder })
  }

  const discount =
    voucher.type === 'fixed'
      ? Math.min(voucher.value, cartTotal)
      : Math.round(cartTotal * (voucher.value / 100) * 100) / 100

  return NextResponse.json({ valid: true, code, discount, label: voucher.label })
}
