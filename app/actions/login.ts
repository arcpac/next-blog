'use server'
import bcrypt from 'bcrypt'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { actionClient } from '@/lib/safe-action'
import { LoginSchema } from '@/lib/schemas/login'
import { createSession } from '@/lib/session'

export const loginUser = actionClient
  .schema(LoginSchema)
  .action(async ({ parsedInput: { email, password } }) => {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return { failure: 'Invalid credentials.' }

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return { failure: 'Invalid credentials.' }

    await createSession(user.id)
    redirect('/blogs')
  })
