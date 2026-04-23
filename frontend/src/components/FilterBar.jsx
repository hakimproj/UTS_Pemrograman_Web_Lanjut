function FilterBar({ kategoriList, filterKategori, filterKesulitan, onFilterChange }) {
  return (
    <div className="filter-bar">
      <span className="filter-label">🔍 Filter:</span>
      <select
        value={filterKategori}
        onChange={e => onFilterChange('kategori', e.target.value)}
        className="filter-select"
      >
        <option value="">Semua Kategori</option>
        {kategoriList.map(k => (
          <option key={k} value={k}>{k}</option>
        ))}
      </select>

      <select
        value={filterKesulitan}
        onChange={e => onFilterChange('kesulitan', e.target.value)}
        className="filter-select"
      >
        <option value="">Semua Kesulitan</option>
        <option value="Mudah">😊 Mudah</option>
        <option value="Sedang">😐 Sedang</option>
        <option value="Sulit">😤 Sulit</option>
      </select>

      {(filterKategori || filterKesulitan) && (
        <button
          className="btn-reset"
          onClick={() => { onFilterChange('kategori', ''); onFilterChange('kesulitan', '') }}
        >
          ✕ Reset
        </button>
      )}
    </div>
  )
}

export default FilterBar