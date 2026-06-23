// Voucher/discount code definitions.
// Nando: add new codes by adding entries to VOUCHER_CODES below.
// type 'fixed' = EUR amount off; type 'percent' = percentage off (0-100)
// minOrder = optional minimum cart total in EUR

export interface VoucherCode {
  type: 'fixed' | 'percent'
  value: number
  label: string
  minOrder?: number
}

export const VOUCHER_CODES: Record<string, VoucherCode> = {
  WILLKOMMEN5: {
    type: 'fixed',
    value: 5,
    label: '5 € Willkommens-Gutschein',
  },
  // SUMMER10: { type: 'percent', value: 10, label: '10% Sommer-Rabatt', minOrder: 30 },
  // FREUND5: { type: 'fixed', value: 5, label: '5 € Freunde-Gutschein' },
}
