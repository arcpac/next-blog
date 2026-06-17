'use server'
import bcrypt from 'bcrypt'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { actionClient } from '@/lib/safe-action'
import { RegisterSchema } from '@/lib/schemas/register'

export const registerUser = actionClient
  .schema(RegisterSchema)
  .action(async ({ parsedInput: { username, email, password, first_name, last_name } }) => {
    const existing = await prisma.user.findFirst({
      where: { OR: [{ username }, { email }] },
    })
    if (existing) return { failure: 'Username or email already taken.' }

    const hashed = await bcrypt.hash(password, 12)
    await prisma.user.create({
      data: { username, email, password: hashed, first_name, last_name },
    })

    redirect('/login')
  })
