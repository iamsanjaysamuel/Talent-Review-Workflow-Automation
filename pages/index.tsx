import Link from 'next/link'
import { signIn, signOut, useSession } from 'next-auth/react'

export default function Home() {
  const { data: session } = useSession()
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Talent Review</h1>
          <nav>
            {!session ? (
              <button onClick={() => signIn()} className="px-4 py-2 bg-indigo-600 text-white rounded">Sign in</button>
            ) : (
              <div className="flex items-center gap-4">
                <span className="text-sm">{session.user?.email}</span>
                <button onClick={() => signOut()} className="px-3 py-1 border rounded">Sign out</button>
              </div>
            )}
          </nav>
        </div>
      </header>
      <main className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-semibold">Welcome to Talent Review Workflow Automation</h2>
          <p className="mt-4 text-gray-600">This repo contains Phase 1: Authentication and RBAC scaffold. Use the signup page to create accounts during development or run the seed script to create demo users.</p>
          <div className="mt-6">
            <Link href="/auth/signup"><a className="px-4 py-2 bg-green-600 text-white rounded">Sign up (dev)</a></Link>
            <Link href="/admin/users"><a className="ml-4 px-4 py-2 bg-blue-600 text-white rounded">Admin Users</a></Link>
          </div>
        </div>
      </main>
    </div>
  )
}
