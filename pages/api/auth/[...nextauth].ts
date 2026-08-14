import NextAuth, { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { compare } from 'argon2'
import { prisma } from '../../../lib/prisma'

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
          include: { userRoles: { include: { role: true } } },
        })
        if (!user) return null
        const ok = await compare(credentials.password, user.passwordHash)
        if (!ok) return null
        // Return minimal user object for session
        const roles = user.userRoles.map(ur => ur.role.name)
        return { id: user.id, name: user.name, email: user.email, roles }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.roles = (user as any).roles || []
        token.name = (user as any).name
        token.email = (user as any).email
        token.id = (user as any).id
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user = session.user || {}
        ;(session.user as any).id = token.id
        ;(session.user as any).roles = token.roles || []
      }
      return session
    },
  },
}

export default NextAuth(authOptions)
