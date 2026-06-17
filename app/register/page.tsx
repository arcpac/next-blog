'use client'
import { useAction } from 'next-safe-action/hooks'
import { registerUser } from '../actions/register'

export default function RegisterPage() {
  const { execute, result, isPending } = useAction(registerUser)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    execute({
      username: fd.get('username') as string,
      email: fd.get('email') as string,
      password: fd.get('password') as string,
      first_name: fd.get('first_name') as string,
      last_name: fd.get('last_name') as string,
    })
  }

  const ve = result.validationErrors

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">Create account</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {result.data?.failure && (
          <p className="text-sm text-red-600 dark:text-red-400">{result.data.failure}</p>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Field label="First name" name="first_name" error={ve?.first_name?._errors?.[0]} />
          <Field label="Last name" name="last_name" error={ve?.last_name?._errors?.[0]} />
        </div>

        <Field label="Username" name="username" error={ve?.username?._errors?.[0]} />
        <Field label="Email" name="email" type="email" error={ve?.email?._errors?.[0]} />
        <Field label="Password" name="password" type="password" error={ve?.password?._errors?.[0]} />

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {isPending ? 'Creating account…' : 'Register'}
        </button>
      </form>
    </div>
  )
}

function Field({
  label,
  name,
  type = 'text',
  error,
}: {
  label: string
  name: string
  type?: string
  error?: string
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}
