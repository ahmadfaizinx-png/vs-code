"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function MemberLogin() {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // demo: fixed secret code
    if (code.trim() === 'KIR 19010555X1') {
      // for now redirect to a simple dashboard route
      router.push('/member/dashboard')
    } else {
      setError('Kode rahasia tidak valid')
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Akses Anggota KIR</h2>
      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <div>
          <label className="block text-sm mb-1">Nama User</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Kode Rahasia</label>
          <input value={code} onChange={(e) => setCode(e.target.value)} className="w-full border rounded px-3 py-2" />
        </div>
        {error && <p className="text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Masuk</button>
        </div>
      </form>
    </div>
  )
}
