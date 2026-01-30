import Link from 'next/link'

export default function Home() {
  return (
    <main>
      <h1 className="text-3xl font-bold mb-4">Web Karya KIR</h1>
      <p className="mb-6">Pilih peran Anda untuk melanjutkan:</p>

      <div className="flex gap-4">
        <Link href="/reader" className="px-6 py-3 bg-blue-600 text-white rounded">Saya sebagai pembaca</Link>
        <Link href="/member" className="px-6 py-3 border border-gray-300 rounded">Saya sebagai anggota KIR</Link>
      </div>
    </main>
  )
}
