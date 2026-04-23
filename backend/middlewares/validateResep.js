const validateResep = (req, res, next) => {
  const { nama, kategori, kesulitan, bahan, langkah } = req.body;

  if (!nama || nama.trim() === '') {
    return res.status(400).json({ success: false, message: 'Nama resep wajib diisi.' });
  }
  if (!kategori || kategori.trim() === '') {
    return res.status(400).json({ success: false, message: 'Kategori wajib diisi.' });
  }
  if (!kesulitan) {
    return res.status(400).json({ success: false, message: 'Tingkat kesulitan wajib dipilih.' });
  }
  if (!bahan || !Array.isArray(bahan) || bahan.length < 1) {
    return res.status(400).json({ success: false, message: 'Minimal harus ada 1 bahan.' });
  }
  if (!langkah || !Array.isArray(langkah) || langkah.length < 1) {
    return res.status(400).json({ success: false, message: 'Minimal harus ada 1 langkah.' });
  }

  const bahanValid = bahan.every(b => b && b.trim() !== '');
  if (!bahanValid) {
    return res.status(400).json({ success: false, message: 'Semua bahan harus diisi.' });
  }

  const langkahValid = langkah.every(l => l && l.trim() !== '');
  if (!langkahValid) {
    return res.status(400).json({ success: false, message: 'Semua langkah harus diisi.' });
  }

  next();
};

module.exports = validateResep;