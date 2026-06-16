'use client'
import { useAction } from 'next-safe-action/hooks'
import { loginUser } from '../actions/login'

export function LoginForm({ from }: { from?: string }) {
  const { execute, result, isPending } = useAction(loginUser)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    execute({
      email: fd.get('email') as string,
      password: fd.get('password') as string,
      from: (fd.get('from') as string) || undefined,
    })
  }

  const ve = result.validationErrors

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">Sign in</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {result.data?.failure && (
          <p className="text-sm text-red-600 dark:text-red-400">{result.data.failure}</p>
        )}

        {from && <input type="hidden" name="from" value={from} />}

        <Field label="Email" name="email" type="email" error={ve?.email?._errors?.[0]} />
        <Field label="Password" name="password" type="password" error={ve?.password?._errors?.[0]} />

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {isPending ? 'Signing in…' : 'Sign in'}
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
