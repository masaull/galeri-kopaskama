import React, { useRef, useMemo } from 'react';
import { MoreVertical, Play } from 'lucide-react';

const VideoCard = ({ title, channel, thumbnail, onClick }) => {
  const videoRef = useRef(null);
  
  // Deteksi apakah file adalah video berdasarkan ekstensi
  const isVideo = thumbnail?.match(/\.(mp4|webm|ogg|mov)$/i);

  // Menggunakan useMemo agar angka random tidak berubah saat re-render komponen
  const randomStats = useMemo(() => {
    // 1. Generate Durasi Random (Misal 12:45)
    const mins = Math.floor(Math.random() * 15) + 1;
    const secs = Math.floor(Math.random() * 59);
    const duration = `${mins}:${secs < 10 ? '0' + secs : secs}`;

    // 2. Generate Views Random (Misal 1.5K atau 500)
    const viewsNum = Math.floor(Math.random() * 50) + 1;
    const viewsSuffix = Math.random() > 0.5 ? 'K' : '';
    const views = `${viewsNum}${viewsSuffix} views`;

    // 3. Generate Waktu Random
    const times = ["2 jam yang lalu", "5 jam yang lalu", "1 hari yang lalu", "3 hari yang lalu", "1 minggu yang lalu", "2 minggu yang lalu", "1 bulan yang lalu"];
    const time = times[Math.floor(Math.random() * times.length)];

    return { duration, views, time };
  }, []);

  const handleMouseEnter = () => {
    if (isVideo && videoRef.current) {
      videoRef.current.play().catch(err => console.log("Autoplay blocked"));
    }
  };

  const handleMouseLeave = () => {
    if (isVideo && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0.5;
    }
  };

  return (
    <div 
      className="flex flex-col gap-3 cursor-pointer group mb-6"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Thumbnail Container */}
      <div 
        onClick={onClick}
        className="relative aspect-video rounded-2xl overflow-hidden bg-slate-200 shadow-sm group-hover:shadow-xl transition-all duration-500"
      >
        {isVideo ? (
          <video 
            ref={videoRef}
            className="w-full h-full object-cover bg-black"
            muted
            playsInline
            preload="metadata"
          >
            <source src={`${thumbnail}#t=0.5`} type="video/mp4" />
          </video>
        ) : (
          <img 
            src={thumbnail || "https://via.placeholder.com/640x360"} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-100 group-hover:opacity-0 transition-opacity">
          {isVideo && (
            <div className="bg-white/20 backdrop-blur-md p-2.5 rounded-full border border-white/30 text-white shadow-xl">
              <Play size={20} fill="white" />
            </div>
          )}
        </div>

        {/* Durasi Badge (Random) */}
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-black px-1.5 py-0.5 rounded-md backdrop-blur-sm tracking-tighter z-10">
          {randomStats.duration}
        </div>
      </div>

      {/* Info Section */}
      <div className="flex gap-3 px-1">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-black text-yellow-900 text-xs overflow-hidden border border-slate-200 shadow-sm">
            {channel?.charAt(0) || 'K'}
          </div>
        </div>
        <div className="flex flex-col flex-1 gap-0.5">
          <h3 className="text-[15px] font-bold leading-snug line-clamp-2 text-slate-900 group-hover:text-yellow-600 transition-colors uppercase italic tracking-tight">
            {title}
          </h3>
          <div className="flex flex-col text-[12px] text-slate-500 font-bold tracking-tighter">
            <span className="hover:text-black transition-colors">{channel || 'KOPASKAMA Media'}</span>
            {/* Views & Time (Random) */}
            <span className="opacity-60">{randomStats.views} • {randomStats.time}</span>
          </div>
        </div>
        <button className="h-fit p-1 text-slate-300 hover:text-slate-600 transition-colors">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
};

export default VideoCard;
