import axios from 'axios';

// Konfigurasi Instance Axios
// Menggunakan VITE_API_URL dari .env jika ada, jika tidak gunakan URL production
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api-galeri.kopaskama.my.id',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
