import { useState } from 'react'
import Router from 'next/router'

export default function SignUp() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('SOURCER')
  const [msg, setMsg] = useState('')

  async function submit(e: any) {
    e.preventDefault()
    const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password, role }) })
    if (res.ok) {
      setMsg('User created (admin-only endpoint).')
      Router.push('/')
    } else {
      const j = await res.json()
      setMsg(j.error || 'Failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Sign up (dev/admin only)</h2>
        <form onSubmit={submit}>
          <label className="block">Name</label>
          <input className="w-full border p-2 rounded mb-2" value={name} onChange={e => setName(e.target.value)} />
          <label className="block">Email</label>
          <input className="w-full border p-2 rounded mb-2" value={email} onChange={e => setEmail(e.target.value)} />
          <label className="block">Password</label>
          <input type="password" className="w-full border p-2 rounded mb-2" value={password} onChange={e => setPassword(e.target.value)} />
          <label className="block">Role</label>
          <select className="w-full border p-2 rounded mb-4" value={role} onChange={e => setRole(e.target.value)}>
            <option value="SOURCER">Sourcer</option>
            <option value="REVIEWER">Reviewer</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">Create (Admin only)</button>
        </form>
        {msg && <p className="mt-3 text-sm text-red-600">{msg}</p>}
      </div>
    </div>
  )
}
