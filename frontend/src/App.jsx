import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import Dashboard from './pages/Dashboard';
import MenuPage from './pages/MenuPage';
import api from './services/api';
import { X, Download, Share2, Calendar, Eye } from 'lucide-react';

const categories = [
  "All", "Kopaskama", "MAN 6 Jombang", "Paskibra", "Live", "Galeri", 
  "Dokumentasi", "Latihan", "Lomba", "Event", "Sekolah", "Aksi"
];

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchAllVideos = async () => {
      try {
        const res = await api.get('/api/videos');
        setVideos(res.data);
      } catch (err) {
        console.error('Gagal mengambil data home:', err);
      } finally {
        setTimeout(() => setLoading(false), 500);
      }
    };
    fetchAllVideos();
  }, []);

  const openModal = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  if (loading) {
    return (
      <main className="flex-1 px-4 lg:ml-60 pt-4 flex items-center justify-center min-h-[80vh]">
        <div className="w-10 h-10 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
      </main>
    );
  }

  return (
    <main className="flex-1 px-4 lg:ml-60 pt-2 overflow-x-hidden bg-white min-h-screen">
      {/* Categories Bar - Posisi diperbaiki agar pas di bawah navbar */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-4 mb-8 bg-white sticky top-0 z-30 py-4 border-b border-gray-100 shadow-[0_4px_10px_-4px_rgba(0,0,0,0.05)]">
        {categories.map((cat, idx) => (
          <button 
            key={idx} 
            className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300 ${
              idx === 0 
                ? 'bg-yellow-400 text-yellow-950 shadow-md shadow-yellow-100' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Videos Grid - Ditambahkan Margin Top agar tidak terpotong */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 mt-2">
        {videos.map((video) => (
          <VideoCard 
            key={video.id} 
            title={video.title}
            channel={video.Menu?.label || "KOPASKAMA Official"}
            thumbnail={video.thumbnail}
            onClick={() => openModal(video)}
          />
        ))}
      </div>

      {videos.length === 0 && (
        <div className="p-20 text-center text-gray-400 font-bold uppercase tracking-widest">
          Belum ada konten galeri.
        </div>
      )}

      {/* --- CINEMATIC MODAL PREVIEW (HOME) --- */}
      {isModalOpen && selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
          <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl animate-in fade-in duration-500" onClick={closeModal}></div>
          <div className="relative w-full max-w-6xl flex flex-col md:flex-row gap-8 items-center animate-in zoom-in-95 duration-500">
            <button onClick={closeModal} className="absolute -top-12 right-0 p-2 text-white/50 hover:text-white transition-all"><X size={32} /></button>
            <div className="flex-1 w-full bg-black rounded-[2rem] overflow-hidden shadow-2xl border border-white/5">
              {selectedItem.type === 'video' ? (
                <video controls autoPlay className="w-full h-auto max-h-[80vh]">
                  <source src={selectedItem.thumbnail} type="video/mp4" />
                </video>
              ) : (
                <img src={selectedItem.thumbnail} className="w-full h-auto max-h-[80vh] object-contain mx-auto" alt="" />
              )}
            </div>
            <div className="w-full md:w-80 text-white flex flex-col gap-6">
              <div className="space-y-4">
                <span className="px-2 py-1 bg-yellow-500 text-yellow-900 rounded text-[9px] font-black uppercase tracking-widest">{selectedItem.Menu?.label || 'General'}</span>
                <h2 className="text-3xl font-black italic uppercase leading-none">{selectedItem.title}</h2>
                <div className="flex items-center gap-4 text-white/50 text-xs font-bold uppercase tracking-widest border-y border-white/5 py-4">
                  <div className="flex items-center gap-1.5"><Calendar size={14}/> 2024</div>
                  <div className="flex items-center gap-1.5"><Eye size={14}/> Popular</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a href={selectedItem.thumbnail} download className="flex items-center justify-center gap-2 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase shadow-xl hover:bg-slate-200 transition-all">
                  <Download size={16} /> Save
                </a>
                <button className="flex items-center justify-center gap-2 py-4 bg-white/10 text-white rounded-2xl font-black text-xs uppercase border border-white/10 hover:bg-white/20">
                  <Share2 size={16} /> Share
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

function App() {
  return (
    <Router>
      <div className="bg-white min-h-screen text-gray-900">
        <Navbar />
        <div className="flex pt-14">
          <Sidebar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/:slug" element={<MenuPage />} />
            <Route path="/history" element={<MenuPage />} />
            <Route path="/watch-later" element={<MenuPage />} />
            <Route path="/liked" element={<MenuPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
