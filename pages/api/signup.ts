import { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../lib/prisma'
import { hash } from 'argon2'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { name, email, password, role } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Missing email or password' })
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return res.status(409).json({ error: 'User exists' })
  const passwordHash = await hash(password)
  const user = await prisma.user.create({ data: { name, email, passwordHash } })
  if (role) {
    const roleRec = await prisma.role.findUnique({ where: { name: role } })
    if (roleRec) {
      await prisma.userRole.create({ data: { userId: user.id, roleId: roleRec.id } })
    }
  }
  return res.status(201).json({ id: user.id, email: user.email })
}
