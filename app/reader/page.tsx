import React from 'react'

const categories = ['experimen', 'fakta', 'kata kata motivasi', 'berita terkini', 'karya kir lainnya', 'info kir']

export default function ReaderPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-3">Karya KIR - Pembaca</h2>
      <nav className="mb-4 flex gap-2 flex-wrap">
        {categories.map((c) => (
          <button key={c} className="px-3 py-1 bg-white border rounded shadow-sm">{c}</button>
        ))}
      </nav>

      <section>
        <div className="space-y-4">
          <article className="p-4 bg-white rounded shadow">
            <h3 className="font-medium">Contoh Judul Karya</h3>
            <p className="text-sm text-gray-600">oleh: Anggota KIR</p>
            <p className="mt-2">Ringkasan karya akan ditampilkan di sini. Pembaca dapat like, komen, share, dan download.</p>
            <div className="mt-3 flex gap-2">
              <button className="px-2 py-1 bg-red-100 rounded">Like</button>
              <button className="px-2 py-1 bg-blue-100 rounded">Komentar</button>
              <button className="px-2 py-1 bg-green-100 rounded">Bagikan</button>
              <button className="px-2 py-1 bg-gray-100 rounded">Unduh</button>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
