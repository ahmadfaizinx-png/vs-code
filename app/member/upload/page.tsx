"use client"
import { useState } from 'react'

export default function UploadPage() {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('experimen')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Placeholder: implement Supabase upload later
    alert('Karya dikirim (demo): ' + title + ' — ' + category)
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-3">Tambah Karya</h2>
      <form onSubmit={handleSubmit} className="space-y-3 max-w-lg">
        <div>
          <label className="block text-sm mb-1">Judul</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Kategori</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border rounded px-3 py-2">
            <option value="experimen">experimen</option>
            <option value="fakta">fakta</option>
            <option value="kata kata motivasi">kata kata motivasi</option>
            <option value="berita terkini">berita terkini</option>
            <option value="karya kir lainnya">karya kir lainnya</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">File / Media (demo)</label>
          <input type="file" className="w-full" />
        </div>
        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Upload</button>
        </div>
      </form>
    </div>
  )
}
