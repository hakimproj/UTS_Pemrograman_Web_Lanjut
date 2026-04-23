import { useState } from 'react'
import ResepAccordion from './ResepAccordion'

const KESULITAN_COLOR = { Mudah: '#22c55e', Sedang: '#f59e0b', Sulit: '#ef4444' }

function ResepCard({ resep, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  return (
    <div className="resep-card">
      <div className="card-image-wrap">
        <img
          src={resep.gambar || 'https://via.placeholder.com/400x200?text=Resep'}
          alt={resep.nama}
          className="card-image"
          onError={e => { e.target.src = 'https://via.placeholder.com/400x200?text=No+Image' }}
        />
        <span
          className="badge-kesulitan"
          style={{ background: KESULITAN_COLOR[resep.kesulitan] }}
        >
          {resep.kesulitan}
        </span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{resep.nama}</h3>
        <span className="card-kategori">📂 {resep.kategori}</span>
        <p className="card-desc">{resep.deskripsi}</p>

        <ResepAccordion bahan={resep.bahan} langkah={resep.langkah} />

        <div className="card-actions">
          {!confirmDelete ? (
            <button className="btn-delete" onClick={() => setConfirmDelete(true)}>
              🗑️ Hapus
            </button>
          ) : (
            <div className="confirm-delete">
              <span>Yakin hapus?</span>
              <button className="btn-yes" onClick={() => onDelete(resep.id)}>Ya</button>
              <button className="btn-no" onClick={() => setConfirmDelete(false)}>Tidak</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ResepCard