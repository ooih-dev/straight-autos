import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { createUser, getUserByEmail, ensureUsersTable } from '@/lib/db'

const MIN_PW_LENGTH = 8

export async function POST(req: Request) {
  let body: { email?: string; password?: string; name?: string; privacyAccepted?: boolean }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  const email = (body.email ?? '').toString().trim().toLowerCase()
  const password = (body.password ?? '').toString()
  const name = (body.name ?? '').toString().trim() || null
  const privacyAccepted = Boolean(body.privacyAccepted)

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'email_invalid' }, { status: 400 })
  }
  if (!password || password.length < MIN_PW_LENGTH) {
    return NextResponse.json({ error: 'password_too_short' }, { status: 400 })
  }
  if (!privacyAccepted) {
    return NextResponse.json({ error: 'privacy_required' }, { status: 400 })
  }

  if (!process.env.POSTGRES_URL) {
    return NextResponse.json({ error: 'setup_required' }, { status: 503 })
  }

  try {
    await ensureUsersTable()
    const existing = await getUserByEmail(email)
    if (existing) {
      return NextResponse.json({ error: 'email_exists' }, { status: 409 })
    }

    const hash = await bcrypt.hash(password, 12)
    await createUser(email, hash, name, privacyAccepted)

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[register]', err)
    return NextResponse.json({ error: 'server_error' }, { status: 500 })
  }
}
