import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '../auth/[...nextauth]'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getServerSession(req, res, authOptions)
  if (!session) return res.status(401).json({ error: 'Not authenticated' })
  const userRoles = (session.user as any).roles || []
  if (!userRoles.includes('ADMIN')) return res.status(403).json({ error: 'Forbidden' })
  if (req.method === 'GET') {
    const users = await prisma.user.findMany({ include: { userRoles: { include: { role: true } } } })
    const out = users.map(u => ({ id: u.id, name: u.name, email: u.email, roles: u.userRoles.map(ur => ur.role.name) }))
    return res.json(out)
  }
  return res.status(405).end()
}
