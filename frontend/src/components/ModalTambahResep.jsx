import { useState } from 'react'

function ModalTambahResep({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    nama: '', kategori: '', kesulitan: '', deskripsi: '', gambar: '',
    bahan: [''], langkah: [''],
  })
  const [errors, setErrors] = useState({})
  const [showConfirm, setShowConfirm] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.nama.trim()) e.nama = 'Nama wajib diisi'
    if (!form.kategori.trim()) e.kategori = 'Kategori wajib diisi'
    if (!form.kesulitan) e.kesulitan = 'Kesulitan wajib dipilih'
    if (form.bahan.filter(b => b.trim()).length === 0) e.bahan = 'Minimal 1 bahan'
    if (form.langkah.filter(l => l.trim()).length === 0) e.langkah = 'Minimal 1 langkah'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (validate()) setShowConfirm(true)
  }

  const handleConfirm = () => {
    onSubmit({
      ...form,
      bahan: form.bahan.filter(b => b.trim()),
      langkah: form.langkah.filter(l => l.trim()),
    })
    setShowConfirm(false)
  }

  const addField = (type) => {
    setForm(f => ({ ...f, [type]: [...f[type], ''] }))
  }

  const removeField = (type, idx) => {
    setForm(f => ({ ...f, [type]: f[type].filter((_, i) => i !== idx) }))
  }

  const updateField = (type, idx, val) => {
    setForm(f => {
      const arr = [...f[type]]
      arr[idx] = val
      return { ...f, [type]: arr }
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>➕ Tambah Resep Baru</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {/* Info dasar */}
          <div className="form-grid">
            <div className="form-group">
              <label>Nama Resep *</label>
              <input value={form.nama} onChange={e => setForm(f => ({...f, nama: e.target.value}))}
                placeholder="Contoh: Rendang Sapi" className={errors.nama ? 'error' : ''} />
              {errors.nama && <span className="err-msg">{errors.nama}</span>}
            </div>
            <div className="form-group">
              <label>Kategori *</label>
              <input value={form.kategori} onChange={e => setForm(f => ({...f, kategori: e.target.value}))}
                placeholder="Contoh: Masakan Utama" className={errors.kategori ? 'error' : ''} />
              {errors.kategori && <span className="err-msg">{errors.kategori}</span>}
            </div>
            <div className="form-group">
              <label>Tingkat Kesulitan *</label>
              <select value={form.kesulitan} onChange={e => setForm(f => ({...f, kesulitan: e.target.value}))}
                className={errors.kesulitan ? 'error' : ''}>
                <option value="">-- Pilih --</option>
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
              </select>
              {errors.kesulitan && <span className="err-msg">{errors.kesulitan}</span>}
            </div>
            <div className="form-group">
              <label>URL Gambar</label>
              <input value={form.gambar} onChange={e => setForm(f => ({...f, gambar: e.target.value}))}
                placeholder="https://..." />
            </div>
          </div>

          <div className="form-group">
            <label>Deskripsi</label>
            <textarea value={form.deskripsi} onChange={e => setForm(f => ({...f, deskripsi: e.target.value}))}
              placeholder="Ceritakan sedikit tentang resep ini..." rows={2} />
          </div>

          {/* Dynamic Bahan */}
          <div className="dynamic-section">
            <div className="section-header">
              <label>🥘 Bahan-bahan *</label>
              <button type="button" className="btn-add-field" onClick={() => addField('bahan')}>+ Tambah Bahan</button>
            </div>
            {errors.bahan && <span className="err-msg">{errors.bahan}</span>}
            {form.bahan.map((b, i) => (
              <div key={i} className="dynamic-row">
                <input value={b} onChange={e => updateField('bahan', i, e.target.value)}
                  placeholder={`Bahan ${i + 1}`} />
                {form.bahan.length > 1 && (
                  <button type="button" className="btn-remove" onClick={() => removeField('bahan', i)}>✕</button>
                )}
              </div>
            ))}
          </div>

          {/* Dynamic Langkah */}
          <div className="dynamic-section">
            <div className="section-header">
              <label>📋 Langkah Memasak *</label>
              <button type="button" className="btn-add-field" onClick={() => addField('langkah')}>+ Tambah Langkah</button>
            </div>
            {errors.langkah && <span className="err-msg">{errors.langkah}</span>}
            {form.langkah.map((l, i) => (
              <div key={i} className="dynamic-row">
                <span className="step-badge">{i + 1}</span>
                <input value={l} onChange={e => updateField('langkah', i, e.target.value)}
                  placeholder={`Langkah ${i + 1}`} />
                {form.langkah.length > 1 && (
                  <button type="button" className="btn-remove" onClick={() => removeField('langkah', i)}>✕</button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-batal" onClick={onClose}>Batal</button>
          <button className="btn-submit" onClick={handleSubmit}>💾 Simpan Resep</button>
        </div>

        {/* Konfirmasi */}
        {showConfirm && (
          <div className="confirm-overlay">
            <div className="confirm-box">
              <p>Yakin ingin menyimpan resep <strong>"{form.nama}"</strong>?</p>
              <div className="confirm-actions">
                <button className="btn-no" onClick={() => setShowConfirm(false)}>Batal</button>
                <button className="btn-yes" onClick={handleConfirm}>✅ Ya, Simpan!</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ModalTambahResep