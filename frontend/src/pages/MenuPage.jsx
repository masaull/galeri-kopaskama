import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import VideoCard from '../components/VideoCard';
import * as LucideIcons from 'lucide-react';
import { X, Share2, Heart, MoreHorizontal, Download, Maximize2, Play } from 'lucide-react';

const subCategories = ["All", "Terbaru", "Terpopuler", "Video", "Foto", "Dokumentasi"];

const MenuPage = () => {
  const { slug } = useParams();
  const [videos, setVideos] = useState([]);
  const [menuInfo, setMenuInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSub, setActiveSub] = useState("All");

  useEffect(() => {
    const fetchMenuContent = async () => {
      setLoading(true);
      try {
        const menuRes = await api.get('/api/menus');
        const currentMenu = menuRes.data.find(m => m.path === `/${slug}` || m.path === slug);
        
        if (currentMenu) {
          setMenuInfo(currentMenu);
          const videoRes = await api.get(`/api/videos/menu/${currentMenu.id}`);
          setVideos(videoRes.data);
        }
      } catch (err) {
        console.error('Error fetching content:', err);
      } finally {
        setTimeout(() => setLoading(false), 400);
      }
    };

    fetchMenuContent();
  }, [slug]);

  const openModal = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedItem(null), 500);
    document.body.style.overflow = 'auto';
  };

  if (loading) {
    return (
      <div className="flex-1 min-h-screen bg-white lg:ml-60 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const getRandomViews = () => `${(Math.random() * 10).toFixed(1)}K`;
  const getRandomTime = () => {
    const times = ["2 jam yang lalu", "1 hari yang lalu", "3 hari yang lalu", "1 minggu yang lalu", "2 minggu yang lalu", "1 bulan yang lalu"];
    return times[Math.floor(Math.random() * times.length)];
  };

  return (
    <main className="flex-1 px-4 lg:ml-60 pt-2 overflow-x-hidden bg-white min-h-screen animate-in fade-in duration-500">
      
      {/* 1. Header Kategori & Title - Sticky diperbaiki */}
      <div className="mb-8 sticky top-0 z-30 bg-white py-4 border-b border-gray-100 shadow-[0_4px_10px_-4px_rgba(0,0,0,0.05)]">
        <h1 className="text-2xl font-black text-gray-900 mb-4 lowercase first-letter:uppercase">{menuInfo?.label}</h1>
        
        {/* Categories Bar ala YouTube */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {subCategories.map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveSub(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300
                ${activeSub === cat 
                  ? 'bg-yellow-400 text-yellow-950 shadow-md shadow-yellow-100' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Content Grid - Ditambahkan Margin agar tidak terpotong */}
      {videos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 mt-2">
          {videos.map((video, idx) => (
            <div 
              key={video.id} 
              className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <VideoCard 
                title={video.title}
                channel="KOPASKAMA Official"
                views={`${video.views || getRandomViews()} views`}
                time={video.time || getRandomTime()}
                thumbnail={video.thumbnail}
                onClick={() => openModal(video)}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="p-20 border-2 border-dashed border-gray-100 rounded-[2rem] flex flex-col items-center justify-center text-gray-400">
          <LucideIcons.VideoOff size={48} className="mb-4 opacity-20" />
          <p className="text-lg font-bold italic text-gray-300">Belum ada konten di kategori ini.</p>
        </div>
      )}

      {/* --- CINEMATIC MODAL PREVIEW --- */}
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
                <span className="px-2 py-1 bg-yellow-500 text-yellow-900 rounded text-[9px] font-black uppercase tracking-widest">{selectedItem.type}</span>
                <h2 className="text-3xl font-black italic uppercase leading-none">{selectedItem.title}</h2>
                <div className="flex items-center gap-4 text-white/50 text-xs font-bold uppercase tracking-widest border-y border-white/5 py-4">
                  <div className="flex items-center gap-1.5"><LucideIcons.Calendar size={14}/> 2024</div>
                  <div className="flex items-center gap-1.5"><LucideIcons.Eye size={14}/> {selectedItem.views}</div>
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

export default MenuPage;
