// Import library yang diperlukan
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Inisialisasi Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Mengizinkan cross-origin requests
app.use(express.json()); // Parsing request body ke format JSON
app.use('/uploads', express.static('uploads')); // Akses file upload secara publik

// Import Database Config
const db = require('./config/db');

// Import Routes
const menuRoutes = require('./routes/menuRoutes');
const videoRoutes = require('./routes/videoRoutes');

// Daftar Route
app.use('/api/menus', menuRoutes);
app.use('/api/videos', videoRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Selamat datang di API Galeri Kopaskama!' });
});

// Sinkronisasi Database dan Menjalankan Server
db.sync({ alter: true }) // Izinkan perubahan skema tabel (seperti menambah kolom type)
  .then(() => {
    console.log('✅ Koneksi database MySQL & Sinkronisasi berhasil.');
    app.listen(PORT, () => {
      console.log(`🚀 Server berjalan di: http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Tidak dapat terhubung ke database:', err);
  });
