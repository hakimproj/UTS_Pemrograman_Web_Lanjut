import { useState, useEffect, useCallback } from 'react'
import FilterBar from './components/FilterBar'
import ResepCard from './components/ResepCard'
import Pagination from './components/Pagination'
import ModalTambahResep from './components/ModalTambahResep'
import './App.css'

function App() {
  const [resepList, setResepList] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [kategoriList, setKategoriList] = useState([])
  const [filterKategori, setFilterKategori] = useState('')
  const [filterKesulitan, setFilterKesulitan] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [notification, setNotification] = useState(null)

  const LIMIT = 6
  const API = 'http://localhost:5000/api'

  const fetchResep = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: LIMIT,
        ...(filterKategori && { kategori: filterKategori }),
        ...(filterKesulitan && { kesulitan: filterKesulitan }),
      })
      const res = await fetch(`${API}/resepUMKM?${params}`)
      const data = await res.json()
      if (data.success) {
        setResepList(data.data)
        setPagination(data.pagination)
      }
    } catch {
      setError('Gagal memuat data. Pastikan backend berjalan.')
    } finally {
      setLoading(false)
    }
  }, [currentPage, filterKategori, filterKesulitan])

  useEffect(() => {
    fetchResep()
  }, [fetchResep])

  useEffect(() => {
    fetch(`${API}/resepUMKM/kategori`)
      .then(r => r.json())
      .then(d => d.success && setKategoriList(d.data))
      .catch(() => {})
  }, [])

  const handleFilterChange = (type, value) => {
    setCurrentPage(1)
    if (type === 'kategori') setFilterKategori(value)
    else setFilterKesulitan(value)
  }

  const showNotification = (msg, type) => {
    setNotification({ msg, type })
    setTimeout(() => setNotification(null), 3500)
  }

  const handleTambahResep = async (formData) => {
    try {
      const res = await fetch(`${API}/resepUMKM`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        showNotification('🎉 Resep berhasil ditambahkan!', 'success')
        fetchResep()
        setShowModal(false)
        // Refresh kategori
        fetch(`${API}/resepUMKM/kategori`)
          .then(r => r.json())
          .then(d => d.success && setKategoriList(d.data))
      } else {
        showNotification(`❌ ${data.message}`, 'error')
      }
    } catch {
      showNotification('❌ Gagal menghubungi server.', 'error')
    }
  }

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API}/resepUMKM/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        showNotification('🗑️ Resep berhasil dihapus.', 'success')
        fetchResep()
      }
    } catch {
      showNotification('❌ Gagal menghapus resep.', 'error')
    }
  }

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <span className="header-icon">🍜</span>
            <div>
              <h1>Resep Masakan Nusantara</h1>
              <p>Mendukung UMKM Go Digital & Go Global 🇮🇩</p>
            </div>
          </div>
          <button className="btn-tambah" onClick={() => setShowModal(true)}>
            + Tambah Resep
          </button>
        </div>
      </header>

      {/* NOTIFICATION */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.msg}
        </div>
      )}

      {/* MAIN */}
      <main className="main-content">
        <FilterBar
          kategoriList={kategoriList}
          filterKategori={filterKategori}
          filterKesulitan={filterKesulitan}
          onFilterChange={handleFilterChange}
        />

        {loading && <div className="loading">⏳ Memuat resep...</div>}
        {error && <div className="error-msg">{error}</div>}

        {!loading && !error && (
          <>
            <p className="result-info">
              Menampilkan {resepList.length} dari {pagination.total || 0} resep
            </p>
            {resepList.length === 0 ? (
              <div className="empty">😔 Tidak ada resep ditemukan.</div>
            ) : (
              <div className="resep-grid">
                {resepList.map(resep => (
                  <ResepCard key={resep.id} resep={resep} onDelete={handleDelete} />
                ))}
              </div>
            )}
            <Pagination
              pagination={pagination}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>🇮🇩 Resep Masakan Nusantara — Mendukung Gerakan Bangga Buatan Indonesia</p>
      </footer>

      {/* MODAL */}
      {showModal && (
        <ModalTambahResep
          onClose={() => setShowModal(false)}
          onSubmit={handleTambahResep}
        />
      )}
    </div>
  )
}

export default App