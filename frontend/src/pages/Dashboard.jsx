import React, { useState, useEffect } from 'react';
import api from '../services/api';
import * as LucideIcons from 'lucide-react';
import { 
  Plus, Trash2, ExternalLink, Video as VideoIcon, 
  Image as ImageIcon, Upload, Layout, BarChart3, 
  Settings, FolderKanban, Search
} from 'lucide-react';

const RECOMMENDED_ICONS = [
  'Home', 'Video', 'Image', 'Users', 'Bell', 'History', 'Clock', 'ThumbsUp', 
  'Trophy', 'Medal', 'Award', 'Crown', 'Star', 'ScrollText', 'PartyPopper', 
  'Camera', 'Rocket', 'Zap', 'Target', 'Globe'
];

const Dashboard = () => {
  const [menus, setMenus] = useState([]);
  const [videos, setVideos] = useState([]);
  const [uploading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('media');
  
  const [menuFormData, setMenuFormData] = useState({ label: '', icon: 'Home', path: '/', order: 0 });
  const [videoTitle, setVideoTitle] = useState('');
  const [selectedMenuId, setSelectedMenuId] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [menuRes, videoRes] = await Promise.all([
        api.get('/api/menus'),
        api.get('/api/videos')
      ]);
      setMenus(menuRes.data);
      setVideos(videoRes.data);
      if (menuRes.data.length > 0 && !selectedMenuId) {
        setSelectedMenuId(menuRes.data[0].id.toString());
      }
    } catch (err) {
      console.error('Gagal mengambil data:', err);
    }
  };

  const handleMenuCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/menus', menuFormData);
      setMenuFormData({ label: '', icon: 'Home', path: '/', order: 0 });
      fetchData();
    } catch (err) { alert('Gagal membuat menu'); }
  };

  const handleMenuDelete = async (id) => {
    if (window.confirm('Hapus menu ini?')) {
      await api.delete(`/api/menus/${id}`);
      fetchData();
    }
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile || !selectedMenuId) return alert('Lengkapi data!');
    const formData = new FormData();
    formData.append('title', videoTitle);
    formData.append('menuId', selectedMenuId);
    formData.append('file', selectedFile);

    setLoading(true);
    try {
      await api.post('/api/videos', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setVideoTitle('');
      setSelectedFile(null);
      fetchData();
      alert('Konten berhasil diterbitkan!');
    } catch (err) { alert('Gagal mengunggah file.'); }
    finally { setLoading(false); }
  };

  const handleVideoDelete = async (id) => {
    if (window.confirm('Hapus konten ini secara permanen?')) {
      await api.delete(`/api/videos/${id}`);
      fetchData();
    }
  };

  return (
    <div className="p-8 md:p-12 bg-[#fcfdfe] min-h-screen lg:ml-60 font-sans animate-in fade-in duration-700">
      
      {/* STUDIO HEADER */}
      <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Kopaskama Studio</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight text-lowercase first-letter:uppercase">Creator Studio</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:border-yellow-400 transition-all flex items-center gap-2 shadow-sm">
            <LucideIcons.ExternalLink size={16} /> View Site
          </button>
          <div className="w-10 h-10 bg-yellow-400 rounded-2xl flex items-center justify-center text-yellow-900 shadow-lg shadow-yellow-100">
            <Settings size={20} />
          </div>
        </div>
      </header>

      {/* ANALYTICS CARDS - Warna Kuning Smooth */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50 flex items-center gap-6">
          <div className="p-4 bg-yellow-50 text-yellow-600 rounded-[1.5rem]"><Layout size={28}/></div>
          <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none mb-2">Total Menu</p>
            <h3 className="text-3xl font-black text-slate-900">{menus.length}</h3>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50 flex items-center gap-6">
          <div className="p-4 bg-yellow-50 text-yellow-600 rounded-[1.5rem]"><VideoIcon size={28}/></div>
          <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none mb-2">Total Media</p>
            <h3 className="text-3xl font-black text-slate-900">{videos.length}</h3>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50 flex items-center gap-6">
          <div className="p-4 bg-yellow-50 text-yellow-600 rounded-[1.5rem]"><BarChart3 size={28}/></div>
          <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none mb-2">Performance</p>
            <h3 className="text-3xl font-black text-slate-900">Optimal</h3>
          </div>
        </div>
      </div>

      {/* MANAGEMENT TABS */}
      <div className="flex gap-4 mb-8 bg-slate-100/50 w-fit p-1.5 rounded-[1.5rem]">
        <button 
          onClick={() => setActiveTab('media')}
          className={`px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'media' ? 'bg-white text-yellow-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Media Library
        </button>
        <button 
          onClick={() => setActiveTab('sidebar')}
          className={`px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'sidebar' ? 'bg-white text-yellow-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Nav Manager
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
        <div className="xl:col-span-4">
          {activeTab === 'media' ? (
            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50">
              <h2 className="text-xl font-black mb-8 flex items-center gap-3"><Upload className="text-yellow-500" /> Publish Media</h2>
              <form onSubmit={handleFileUpload} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kategori</label>
                  <select 
                    value={selectedMenuId} onChange={(e) => setSelectedMenuId(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400/20 font-bold text-slate-700 appearance-none transition-all"
                  >
                    {menus.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Judul Konten</label>
                  <input 
                    type="text" value={videoTitle} onChange={(e) => setVideoTitle(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400/20 font-bold placeholder:text-slate-300 transition-all"
                    placeholder="Contoh: Juara LKBB 2024" required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">File Source</label>
                  <input 
                    type="file" onChange={(e) => setSelectedFile(e.target.files[0])}
                    className="hidden" id="studio-upload" accept="image/*,video/*"
                  />
                  <label 
                    htmlFor="studio-upload"
                    className="w-full px-5 py-8 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-yellow-400 hover:bg-yellow-50/30 transition-all group"
                  >
                    <div className="p-3 bg-white rounded-2xl shadow-sm text-slate-400 group-hover:text-yellow-500 transition-colors"><Upload size={24}/></div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{selectedFile ? selectedFile.name : 'Pilih Gambar atau Video'}</p>
                  </label>
                </div>
                <button 
                  disabled={uploading}
                  className={`w-full py-5 rounded-[1.8rem] font-black text-white transition-all shadow-xl ${uploading ? 'bg-slate-300' : 'bg-yellow-400 hover:bg-yellow-500 text-yellow-900 shadow-yellow-100 active:scale-95'}`}
                >
                  {uploading ? 'UPLOADING...' : 'PUBLISH TO GALLERY'}
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50">
              <h2 className="text-xl font-black mb-8 flex items-center gap-3"><FolderKanban className="text-yellow-500" /> Navigation</h2>
              <form onSubmit={handleMenuCreate} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Menu Name</label>
                  <input 
                    type="text" value={menuFormData.label} onChange={(e) => setMenuFormData({...menuFormData, label: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400/20 font-bold transition-all"
                    placeholder="e.g. Achievement" required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Path</label>
                    <input 
                      type="text" value={menuFormData.path} onChange={(e) => setMenuFormData({...menuFormData, path: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400/20 font-bold transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Order</label>
                    <input 
                      type="number" value={menuFormData.order} onChange={(e) => setMenuFormData({...menuFormData, order: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400/20 font-black transition-all"
                    />
                  </div>
                </div>
                <button className="w-full py-5 rounded-[1.8rem] bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-black shadow-xl shadow-yellow-50/50 transition-all active:scale-95">SAVE NAVIGATION</button>
              </form>
            </div>
          )}
        </div>

        <div className="xl:col-span-8">
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-100 border border-slate-50 overflow-hidden min-h-[600px]">
            <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
              <h2 className="font-black text-slate-900 uppercase text-[10px] tracking-[0.3em]">Content Management</h2>
              <Search size={18} className="text-slate-300" />
            </div>
            <div className="p-8">
              {activeTab === 'media' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {videos.map(v => (
                    <div key={v.id} className="bg-slate-50 rounded-3xl p-4 transition-all hover:bg-white hover:shadow-xl border border-transparent hover:border-yellow-100 group">
                      <div className="aspect-video rounded-2xl overflow-hidden mb-4 relative">
                        <img src={v.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                        <div className="absolute top-2 right-2 px-2 py-1 bg-yellow-400 text-yellow-900 text-[8px] font-black rounded-md uppercase">{v.type}</div>
                      </div>
                      <h4 className="font-black text-slate-800 text-sm truncate uppercase italic">{v.title}</h4>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-[9px] font-black text-yellow-600 bg-yellow-50 px-2 py-1 rounded-md">{v.Menu?.label}</span>
                        <button onClick={() => handleVideoDelete(v.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {menus.map(m => (
                    <div key={m.id} className="flex items-center gap-6 p-5 bg-slate-50 hover:bg-white hover:shadow-lg rounded-2xl transition-all border border-transparent hover:border-yellow-100 group">
                      <div className="w-8 text-[10px] font-black text-slate-300">#0{m.order}</div>
                      <div className="p-3 bg-white rounded-xl shadow-sm text-yellow-600">{React.createElement(LucideIcons[m.icon] || LucideIcons.HelpCircle, { size: 20 })}</div>
                      <h4 className="flex-1 font-black text-slate-800 tracking-tight">{m.label}</h4>
                      <button onClick={() => handleMenuDelete(m.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={18}/></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #fcfdfe; }
      `}} />
    </div>
  );
};

export default Dashboard;
