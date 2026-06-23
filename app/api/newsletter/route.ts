import { NextResponse } from 'next/server'

const BREVO_API_URL = 'https://api.brevo.com/v3'
const WELCOME_CODE = 'WILLKOMMEN5'
const GUIDE_URL = '/grow-guide.pdf'

export async function POST(req: Request) {
  let email: string
  try {
    const body = await req.json()
    email = (body.email ?? '').toString().trim()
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

      // Add contact to Brevo list
      await fetch(`${BREVO_API_URL}/contacts`, {
        method: 'POST',
        headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          listIds: [listId],
          updateEnabled: true,
          attributes: { WELCOME_CODE: WELCOME_CODE },
        }),
      })

      // Send transactional welcome email
      const senderEmail = process.env.BREVO_SENDER_EMAIL ?? 'noreply@straight-autos.com'
      const senderName = process.env.BREVO_SENDER_NAME ?? 'Straight Autos'
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://straight-autos.vercel.app'

      await fetch(`${BREVO_API_URL}/smtp/email`, {
        method: 'POST',
        headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: { email: senderEmail, name: senderName },
          to: [{ email }],
          subject: 'Willkommen bei Straight Autos – dein Gutschein und Grow-Guide',
          htmlContent: `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#0a0a0a;">
<div style="background:#0a0a0a;color:#fff;font-family:Arial,sans-serif;padding:40px 20px;max-width:560px;margin:0 auto;">
  <div style="text-align:center;margin-bottom:32px;">
    <img src="${siteUrl}/logo.jpg" alt="Straight Autos" style="height:80px;border-radius:8px;"/>
  </div>
  <h1 style="color:#E0B23A;font-size:22px;text-align:center;font-weight:900;margin-bottom:8px;">Willkommen bei Straight Autos!</h1>
  <p style="color:#aaa;text-align:center;font-size:14px;margin-bottom:32px;line-height:1.6;">
    Danke fuer deine Anmeldung. Hier ist dein persönliches Willkommenspaket.
  </p>
  <div style="background:#161616;border:1px solid rgba(224,178,58,0.5);border-radius:12px;padding:28px;margin-bottom:24px;text-align:center;">
    <p style="color:#888;font-size:11px;text-transform:uppercase;letter-spacing:2px;margin:0 0 12px;">Dein Gutschein-Code</p>
    <div style="font-size:30px;font-weight:900;color:#E0B23A;letter-spacing:6px;margin-bottom:10px;">${WELCOME_CODE}</div>
    <p style="color:#aaa;font-size:13px;margin:0;">5 Euro Rabatt auf deine erste Bestellung</p>
  </div>
  <div style="text-align:center;margin-bottom:28px;">
    <a href="${siteUrl}${GUIDE_URL}" style="display:inline-block;background:#E0B23A;color:#000;font-weight:900;text-decoration:none;padding:14px 32px;border-radius:8px;font-size:13px;text-transform:uppercase;letter-spacing:1px;">
      Gratis Grow-Guide herunterladen
    </a>
  </div>
  <hr style="border:none;border-top:1px solid #2a2a2a;margin:24px 0;"/>
  <p style="color:#555;font-size:11px;text-align:center;line-height:1.6;margin:0;">
    Du erhältst diesen Newsletter, weil du dich auf straight-autos.vercel.app angemeldet hast.<br/>
    Straight Autos by Gypsynando · Straight Genetics International
  </p>
</div>
</body>
</html>`,
        }),
      })
    } catch (err) {
      console.error('[newsletter] Brevo error:', err)
      // Do not fail the user-facing request if Brevo errors
    }
  } else {
    // Fallback: log to console (visible in Vercel function logs) and try /tmp for local dev
    console.log(`[newsletter] New signup: ${email} (BREVO_API_KEY not set — activate by adding key to Vercel env)`)
    try {
      // Dynamic import so this does not break on Vercel (where /tmp is ephemeral but writable)
      const { appendFileSync } = await import('fs')
      const entry = JSON.stringify({ email, ts: new Date().toISOString() }) + '\n'
      appendFileSync('/tmp/newsletter_emails.json', entry)
    } catch {
      // Silently ignore; /tmp may not be available in all environments
    }
  }

  return NextResponse.json({ success: true, code: WELCOME_CODE, guideUrl: GUIDE_URL })
}
