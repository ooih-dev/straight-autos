import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { getUserByEmail, recordFailedAttempt, clearFailedAttempts } from './db'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'E-Mail', type: 'email' },
        password: { label: 'Passwort', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        if (!process.env.POSTGRES_URL) return null

        try {
          const user = await getUserByEmail(credentials.email.toLowerCase().trim())
          if (!user) return null

          // Check brute-force lock
          if (user.locked_until && new Date(user.locked_until) > new Date()) return null

          const valid = await bcrypt.compare(credentials.password, user.password_hash)

          if (!valid) {
            await recordFailedAttempt(user.email)
            return null
          }

          await clearFailedAttempts(user.email)
          return { id: String(user.id), email: user.email, name: user.name ?? undefined }
        } catch {
          return null
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        (session.user as typeof session.user & { id: string }).id = token.id as string
      }
      return session
    },
  },
}
