import { sql } from '@vercel/postgres'

export type User = {
  id: number
  email: string
  password_hash: string
  name: string | null
  created_at: string
  privacy_accepted: boolean
  failed_attempts: number
  locked_until: string | null
}

export async function ensureUsersTable(): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      name VARCHAR(255),
      created_at TIMESTAMPTZ DEFAULT NOW(),
      privacy_accepted BOOLEAN NOT NULL DEFAULT FALSE,
      failed_attempts INT NOT NULL DEFAULT 0,
      locked_until TIMESTAMPTZ
    )
  `
}

export async function createUser(
  email: string,
  passwordHash: string,
  name: string | null,
  privacyAccepted: boolean,
): Promise<User> {
  const result = await sql<User>`
    INSERT INTO users (email, password_hash, name, privacy_accepted)
    VALUES (${email}, ${passwordHash}, ${name}, ${privacyAccepted})
    RETURNING *
  `
  return result.rows[0]
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const result = await sql<User>`
    SELECT * FROM users WHERE email = ${email} LIMIT 1
  `
  return result.rows[0] ?? null
}

export async function recordFailedAttempt(email: string): Promise<void> {
  // Lock account for 15 minutes after 5 consecutive failures
  await sql`
    UPDATE users
    SET
      failed_attempts = failed_attempts + 1,
      locked_until = CASE
        WHEN failed_attempts + 1 >= 5 THEN NOW() + INTERVAL '15 minutes'
        ELSE locked_until
      END
    WHERE email = ${email}
  `
}

export async function clearFailedAttempts(email: string): Promise<void> {
  await sql`
    UPDATE users SET failed_attempts = 0, locked_until = NULL WHERE email = ${email}
  `
}
