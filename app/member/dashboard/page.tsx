import Link from 'next/link'

export default function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-3">Dashboard Anggota KIR</h2>
      <p className="mb-4">Gunakan tombol + untuk menambahkan karya Anda.</p>
      <div className="flex gap-2">
        <Link href="/member/upload" className="px-3 py-2 bg-green-600 text-white rounded">+</Link>
      </div>
    </div>
  )
}
