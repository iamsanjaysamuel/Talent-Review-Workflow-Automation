import { getCsrfToken } from 'next-auth/react'
import { useState } from 'react'

export default function SignIn({ csrfToken }: { csrfToken: string | undefined }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Sign in</h2>
        <form method="post" action="/api/auth/callback/credentials">
          <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
          <label className="block">Email</label>
          <input name="email" type="email" className="w-full border p-2 rounded mb-2" onChange={e => setEmail(e.target.value)} />
          <label className="block">Password</label>
          <input name="password" type="password" className="w-full border p-2 rounded mb-4" onChange={e => setPassword(e.target.value)} />
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded">Sign in</button>
        </form>
      </div>
    </div>
  )
}

export async function getServerSideProps(context: any) {
  return { props: { csrfToken: await getCsrfToken(context) } }
}
