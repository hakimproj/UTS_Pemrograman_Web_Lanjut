function Pagination({ pagination, currentPage, onPageChange }) {
  if (!pagination.totalPages || pagination.totalPages <= 1) return null

  return (
    <div className="pagination">
      <button
        className="page-btn"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ← Prev
      </button>

      {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(p => (
        <button
          key={p}
          className={`page-btn ${currentPage === p ? 'active' : ''}`}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}

      <button
        className="page-btn"
        disabled={currentPage === pagination.totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next →
      </button>
    </div>
  )
}

export default Pagination