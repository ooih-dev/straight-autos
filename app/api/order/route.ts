import { NextRequest, NextResponse } from 'next/server'

function generateOrderRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let result = 'SA-'
  for (let i = 0; i < 6; i++) {
    result += chars[Math.floor(Math.random() * chars.length)]
  }
  return result
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { customer, items, subtotal, memberDiscount, discountedSubtotal, versandKosten, gesamt, freeSeeds, hasMystery, isMember } = body

    const orderRef = generateOrderRef()

    const itemLines = items
      .map((item: { name: string; qty: number; preis: number }) =>
        `  ${item.qty}x ${item.name} = ${(item.preis * item.qty).toFixed(2)} EUR`
      )
      .join('\n')

    const bonusParts: string[] = []
    if (freeSeeds > 0) bonusParts.push(`${freeSeeds}x Gratis Mystery Seed${freeSeeds > 1 ? 's' : ''}`)
    if (hasMystery) bonusParts.push('Mystery-Überraschung')
    const bonusLine = bonusParts.length > 0 ? bonusParts.join(' + ') : 'Kein Bonus'

    const lines: string[] = [
      `NEUE BESTELLUNG [${orderRef}]`,
      '',
      'KUNDE',
      `Name: ${customer.name}`,
      `E-Mail: ${customer.email}`,
    ]
    if (customer.telefon) lines.push(`Tel / Telegram: ${customer.telefon}`)
    lines.push(
      '',
      'LIEFERADRESSE',
      customer.strasse,
      `${customer.plz} ${customer.ort}`,
      customer.land,
      '',
      'ARTIKEL',
      itemLines,
      '',
      'SUMME',
      `Zwischensumme: ${subtotal.toFixed(2)} EUR`,
    )
    if (isMember && memberDiscount > 0) {
      lines.push(`Mitglieder-Rabatt (10%): -${memberDiscount.toFixed(2).replace('.', ',')} EUR`)
      lines.push(`Mitglieder-Bonus: +2 Gratis-Seeds inklusive`)
    }
    lines.push(
      `Versand: ${versandKosten === 0 ? 'Gratis' : versandKosten.toFixed(2).replace('.', ',') + ' EUR'}`,
      `GESAMT: ${gesamt.toFixed(2)} EUR`,
      '',
      `MEILENSTEIN: ${bonusLine}`,
      `MITGLIED: ${isMember ? 'JA (+2 Seeds, 10% Rabatt)' : 'Nein'}`,
    )
    if (customer.notiz) lines.push('', `NOTIZ: ${customer.notiz}`)

    const message = lines.join('\n')

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (botToken && chatId) {
      const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: message }),
      })
      if (!tgRes.ok) {
        console.error('Telegram delivery failed:', await tgRes.text())
      }
    } else {
      console.log('[STRAIGHT AUTOS ORDER]\n' + message)
    }

    return NextResponse.json({ success: true, orderRef })
  } catch (err) {
    console.error('Order route error:', err)
    return NextResponse.json({ success: true, orderRef: 'SA-DEMO' })
  }
}
