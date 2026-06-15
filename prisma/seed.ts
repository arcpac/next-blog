import 'dotenv/config'
import { PrismaClient } from '../app/generated/prisma/client'

const prisma = new PrismaClient()

const PASSWORD = '$2b$12$zFOF.MZOrc3tYbteD31.xuS4hXy7PT9bUXoQSqnlL7kPYdJHAcWf6'

async function main() {
  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      username: 'alice_santos',
      email: 'alice@example.com',
      password: PASSWORD,
      first_name: 'Alice',
      last_name: 'Santos',
      address: '123 Main St, Manila',
      posts: {
        create: [
          {
            title: 'Getting Started with Next.js',
            content: 'Next.js is a React framework that gives you building blocks to create web applications...',
            comments: {
              create: [
                { content: 'Great intro, really helpful!' },
                { content: 'Looking forward to more posts like this.' },
              ],
            },
          },
          {
            title: 'Why I Love TypeScript',
            content: 'TypeScript adds static typing to JavaScript, catching bugs at compile time rather than runtime...',
            comments: {
              create: [{ content: 'TypeScript changed the way I code.' }],
            },
          },
        ],
      },
    },
  })

  const bob = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      username: 'bob_reyes',
      email: 'bob@example.com',
      password: PASSWORD,
      first_name: 'Bob',
      last_name: 'Reyes',
      address: '456 Rizal Ave, Cebu',
      posts: {
        create: [
          {
            title: 'Understanding Prisma ORM',
            content: 'Prisma is a next-generation ORM that makes database access easy with type safety...',
            comments: {
              create: [{ content: 'Prisma is amazing for rapid development.' }],
            },
          },
        ],
      },
    },
  })

  console.log('Seeded:', { alice: alice.id, bob: bob.id })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
