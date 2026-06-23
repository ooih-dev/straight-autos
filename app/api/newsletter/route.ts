import { NextResponse } from 'next/server'

const BREVO_API_URL = 'https://api.brevo.com/v3'

export async function POST(req: Request) {
  let email: string
  let source: string
  try {
    const body = await req.json()
    email = (body.email ?? '').toString().trim()
    source = (body.source ?? 'unknown').toString().trim()
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
  }

  const apiKey = process.env.BREVO_API_KEY

  if (apiKey) {
    try {
      const listId = Number(process.env.BREVO_LIST_ID ?? 2)

      await fetch(`${BREVO_API_URL}/contacts`, {
        method: 'POST',
        headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          listIds: [listId],
          updateEnabled: true,
          attributes: { SOURCE: source },
        }),
      })

      const senderEmail = process.env.BREVO_SENDER_EMAIL ?? 'noreply@straight-autos.com'
      const senderName = process.env.BREVO_SENDER_NAME ?? 'Straight Autos'
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://straight-autos-masterclass.vercel.app'

      await fetch(`${BREVO_API_URL}/smtp/email`, {
        method: 'POST',
        headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: { email: senderEmail, name: senderName },
          to: [{ email }],
          subject: 'Du bist angemeldet — Straight Autos Masterclass',
          htmlContent: `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#0a0a0a;">
<div style="background:#0a0a0a;color:#fff;font-family:Arial,sans-serif;padding:40px 20px;max-width:560px;margin:0 auto;">
  <div style="text-align:center;margin-bottom:32px;">
    <img src="${siteUrl}/logo-transparent.png" alt="Straight Autos" style="height:80px;"/>
  </div>
  <h1 style="color:#E0B23A;font-size:22px;text-align:center;font-weight:900;margin-bottom:8px;">
    Du bist dabei!
  </h1>
  <p style="color:#aaa;text-align:center;font-size:14px;margin-bottom:32px;line-height:1.6;">
    Deine Anmeldung zur kostenlosen Straight Autos Masterclass ist eingegangen.
  </p>
  <div style="background:#161616;border:1px solid rgba(224,178,58,0.5);border-radius:12px;padding:28px;margin-bottom:24px;">
    <p style="color:#888;font-size:11px;text-transform:uppercase;letter-spacing:2px;margin:0 0 12px;">
      Was passiert als nächstes
    </p>
    <p style="color:#ccc;font-size:14px;line-height:1.7;margin:0;">
      Kurz vor der Masterclass schicken wir dir den genauen Termin und den Zugangslink direkt an diese E-Mail-Adresse.
      Schau also kurz in dein Postfach, wenn es soweit ist.
    </p>
  </div>
  <div style="background:#161616;border-radius:12px;padding:24px;margin-bottom:24px;">
    <p style="color:#E0B23A;font-size:13px;font-weight:700;margin:0 0 8px;">Was erwartet dich?</p>
    <ul style="color:#aaa;font-size:13px;line-height:1.8;margin:0;padding-left:18px;">
      <li>Rechtslage in Deutschland klar erklärt</li>
      <li>Autoflower-Grundlagen von Anfang an</li>
      <li>Auswahl, Kauf und Setup ohne Umwege</li>
      <li>Eintopfen, Pflege und hohe Erträge</li>
    </ul>
  </div>
  <hr style="border:none;border-top:1px solid #2a2a2a;margin:24px 0;"/>
  <p style="color:#555;font-size:11px;text-align:center;line-height:1.6;margin:0;">
    Du erhältst diese E-Mail, weil du dich auf straight-autos-masterclass.vercel.app angemeldet hast.<br/>
    Straight Autos by Gypsynando &middot; Straight Genetics International
  </p>
</div>
</body>
</html>`,
        }),
      })
    } catch (err) {
      console.error('[newsletter] Brevo error:', err)
    }
  } else {
    console.log(`[newsletter] Masterclass signup: ${email} | source: ${source} (BREVO_API_KEY not set)`)
    try {
      const { appendFileSync } = await import('fs')
      const entry = JSON.stringify({ email, source, ts: new Date().toISOString() }) + '\n'
      appendFileSync('/tmp/masterclass_signups.json', entry)
    } catch {
      // /tmp may not be available in all environments
    }
  }

  return NextResponse.json({ success: true })
}
