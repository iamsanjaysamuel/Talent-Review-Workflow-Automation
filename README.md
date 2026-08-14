# Talent Review Workflow - Phase 1

This commit scaffolds Phase 1: Authentication + RBAC.

Run locally:
1. Copy .env.example to .env and update DATABASE_URL and NEXTAUTH_SECRET
2. npm install
3. npx prisma generate
4. npx prisma migrate dev --name init
5. npm run seed
6. npm run dev

Default seeded users (password: Password123!):
- 4 Sourcers: alice.sourcer@example.com, bob.sourcer@example.com, carol.sourcer@example.com, dan.sourcer@example.com
- 4 Reviewers: eve.reviewer@example.com, frank.reviewer@example.com, grace.reviewer@example.com, heidi.reviewer@example.com
- 2 Admins: ivan.admin@example.com, judy.admin@example.com
