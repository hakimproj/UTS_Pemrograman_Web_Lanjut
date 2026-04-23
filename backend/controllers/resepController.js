const db = require('../config/db');

const getAllResep = async (req, res) => {
  try {
    const { kategori, kesulitan, page = 1, limit = 6 } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = '';
    let params = [];

    if (kategori && kesulitan) {
      whereClause = 'WHERE kategori = ? AND kesulitan = ?';
      params = [kategori, kesulitan];
    } else if (kategori) {
      whereClause = 'WHERE kategori = ?';
      params = [kategori];
    } else if (kesulitan) {
      whereClause = 'WHERE kesulitan = ?';
      params = [kesulitan];
    }

    const [countResult] = await db.query(`SELECT COUNT(*) as total FROM resep ${whereClause}`, params);
    const total = countResult[0].total;

    const [resep] = await db.query(
      `SELECT * FROM resep ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), parseInt(offset)]
    );

    const resepWithDetails = await Promise.all(
      resep.map(async (r) => {
        const [bahan] = await db.query('SELECT * FROM bahan WHERE resep_id = ?', [r.id]);
        const [langkah] = await db.query('SELECT * FROM langkah WHERE resep_id = ? ORDER BY urutan', [r.id]);
        return { ...r, bahan, langkah };
      })
    );

    res.json({
      success: true,
      data: resepWithDetails,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getResepById = async (req, res) => {
  try {
    const { id } = req.params;
    const [resep] = await db.query('SELECT * FROM resep WHERE id = ?', [id]);
    if (resep.length === 0) return res.status(404).json({ success: false, message: 'Resep tidak ditemukan.' });

    const [bahan] = await db.query('SELECT * FROM bahan WHERE resep_id = ?', [id]);
    const [langkah] = await db.query('SELECT * FROM langkah WHERE resep_id = ? ORDER BY urutan', [id]);

    res.json({ success: true, data: { ...resep[0], bahan, langkah } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getKategori = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT DISTINCT kategori FROM resep ORDER BY kategori');
    res.json({ success: true, data: rows.map(r => r.kategori) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const createResep = async (req, res) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const { nama, kategori, kesulitan, deskripsi, gambar, bahan, langkah } = req.body;

    const [result] = await conn.query(
      'INSERT INTO resep (nama, kategori, kesulitan, deskripsi, gambar) VALUES (?, ?, ?, ?, ?)',
      [nama, kategori, kesulitan, deskripsi || '', gambar || '']
    );
    const resepId = result.insertId;

    for (const b of bahan) {
      await conn.query('INSERT INTO bahan (resep_id, nama_bahan) VALUES (?, ?)', [resepId, b]);
    }
    for (let i = 0; i < langkah.length; i++) {
      await conn.query('INSERT INTO langkah (resep_id, urutan, deskripsi) VALUES (?, ?, ?)', [resepId, i + 1, langkah[i]]);
    }

    await conn.commit();
    res.status(201).json({ success: true, message: 'Resep berhasil ditambahkan!', id: resepId });
  } catch (error) {
    await conn.rollback();
    res.status(500).json({ success: false, message: 'Gagal menambahkan resep.', error: error.message });
  } finally {
    conn.release();
  }
};

const deleteResep = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM resep WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Resep tidak ditemukan.' });
    res.json({ success: true, message: 'Resep berhasil dihapus.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { getAllResep, getResepById, getKategori, createResep, deleteResep };