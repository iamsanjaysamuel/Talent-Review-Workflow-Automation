import { PrismaClient } from '@prisma/client'
import { hash } from 'argon2'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding roles...')
  const roles = ['SOURCER', 'REVIEWER', 'ADMIN']
  for (const r of roles) {
    await prisma.role.upsert({ where: { name: r }, update: {}, create: { name: r } })
  }

  console.log('Seeding users...')
  const users = [
    { name: 'Alice Sourcer', email: 'alice.sourcer@example.com', password: 'Password123!', roles: ['SOURCER'] },
    { name: 'Bob Sourcer', email: 'bob.sourcer@example.com', password: 'Password123!', roles: ['SOURCER'] },
    { name: 'Carol Sourcer', email: 'carol.sourcer@example.com', password: 'Password123!', roles: ['SOURCER'] },
    { name: 'Dan Sourcer', email: 'dan.sourcer@example.com', password: 'Password123!', roles: ['SOURCER'] },
    { name: 'Eve Reviewer', email: 'eve.reviewer@example.com', password: 'Password123!', roles: ['REVIEWER'] },
    { name: 'Frank Reviewer', email: 'frank.reviewer@example.com', password: 'Password123!', roles: ['REVIEWER'] },
    { name: 'Grace Reviewer', email: 'grace.reviewer@example.com', password: 'Password123!', roles: ['REVIEWER'] },
    { name: 'Heidi Reviewer', email: 'heidi.reviewer@example.com', password: 'Password123!', roles: ['REVIEWER'] },
    { name: 'Ivan Admin', email: 'ivan.admin@example.com', password: 'Password123!', roles: ['ADMIN'] },
    { name: 'Judy Admin', email: 'judy.admin@example.com', password: 'Password123!', roles: ['ADMIN'] },
  ]

  for (const u of users) {
    const pw = await hash(u.password)
    const user = await prisma.user.create({ data: { name: u.name, email: u.email, passwordHash: pw } })
    for (const r of u.roles) {
      const roleRec = await prisma.role.findUnique({ where: { name: r } })
      if (roleRec) await prisma.userRole.create({ data: { userId: user.id, roleId: roleRec.id } })
    }
  }

  console.log('Seeding complete')
}

main().catch(e => { console.error(e); process.exit(1) }).finally(async () => { await prisma.$disconnect() })
