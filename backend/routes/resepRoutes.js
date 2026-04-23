const express = require('express');
const router = express.Router();
const {
  getAllResep,
  getResepById,
  getKategori,
  createResep,
  deleteResep,
} = require('../controllers/resepController');
const validateResep = require('../middlewares/validateResep');

router.get('/resepUMKM', getAllResep);

router.get('/resepUMKM/kategori', getKategori);

router.get('/resepUMKM/:id', getResepById);

router.post('/resepUMKM', validateResep, createResep);

router.delete('/resepUMKM/:id', deleteResep);

module.exports = router;