import { useState } from 'react'

function ResepAccordion({ bahan, langkah }) {
  const [openBahan, setOpenBahan] = useState(false)
  const [openLangkah, setOpenLangkah] = useState(false)

  return (
    <div className="accordion">
      {/* Bahan */}
      <div className="accordion-item">
        <button
          className={`accordion-header ${openBahan ? 'active' : ''}`}
          onClick={() => setOpenBahan(!openBahan)}
        >
          <span>🥘 Bahan-bahan ({bahan.length})</span>
          <span className="accordion-icon">{openBahan ? '▲' : '▼'}</span>
        </button>
        <div className={`accordion-body ${openBahan ? 'open' : ''}`}>
          <ul className="bahan-list">
            {bahan.map(b => (
              <li key={b.id}>✓ {b.nama_bahan}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Langkah */}
      <div className="accordion-item">
        <button
          className={`accordion-header ${openLangkah ? 'active' : ''}`}
          onClick={() => setOpenLangkah(!openLangkah)}
        >
          <span>📋 Langkah Memasak ({langkah.length})</span>
          <span className="accordion-icon">{openLangkah ? '▲' : '▼'}</span>
        </button>
        <div className={`accordion-body ${openLangkah ? 'open' : ''}`}>
          <ol className="langkah-list">
            {langkah.map((l, i) => (
              <li key={l.id}>
                <span className="step-num">{i + 1}</span>
                {l.deskripsi}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default ResepAccordion