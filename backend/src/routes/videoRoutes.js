const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const multer = require('multer');
const path = require('path');

// Konfigurasi Penyimpanan File (Multer)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Simpan di folder uploads
  },
  filename: (req, file, cb) => {
    // Berikan nama unik: timestamp-nama-asli
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 } // Limit 100MB untuk video
});

// Daftar Route Video
router.get('/', videoController.getAllVideos);
router.get('/menu/:menuId', videoController.getVideosByMenu);

// Route POST: Menambahkan middleware upload.single('file')
router.post('/', upload.single('file'), videoController.createVideo);

router.delete('/:id', videoController.deleteVideo);

module.exports = router;
