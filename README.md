# Proyek Galeri Kopaskama (React + Express + MySQL)

Struktur proyek profesional menggunakan stack full-stack modern.

## Struktur Direktori
- `backend/`: Server Node.js dengan Express dan Sequelize ORM.
- `frontend/`: Aplikasi React menggunakan Vite.

## Persiapan Awal

### 1. Database MySQL
- Pastikan MySQL server Anda sudah berjalan.
- Buat database baru dengan nama `galeri_kopaskama`.

### 2. Konfigurasi Backend
- Masuk ke folder `backend`: `cd backend`
- Instal dependensi: `npm install`
- Salin `.env.example` ke `.env`: `cp .env.example .env` (atau buat file `.env` manual di Windows)
- Sesuaikan konfigurasi database di `.env` (User, Password, Host, Nama DB).

### 3. Konfigurasi Frontend
- Masuk ke folder `frontend`: `cd frontend`
- Instal dependensi: `npm install`

## Menjalankan Proyek

### Jalankan Backend
Di folder `backend`:
```bash
npm run dev
```

### Jalankan Frontend
Di folder `frontend`:
```bash
npm run dev
```

## Fitur & Arsitektur
- **Frontend**: Vite, React 18, React Router, Axios.
- **Backend**: Express JS, MySQL (Sequelize), Dotenv, CORS.
- **Keamanan**: Konfigurasi variabel lingkungan menggunakan `.env`.
- **Organisasi Kode**: Berdasarkan standar industri (Controllers, Models, Routes, Services).
