import axios from 'axios';

// Konfigurasi Instance Axios
// Ubah baseURL ke alamat server backend Anda
const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Anda bisa menambahkan interceptor untuk otentikasi (JWT) di sini di masa depan
// api.interceptors.request.use((config) => { ... });

export default api;
