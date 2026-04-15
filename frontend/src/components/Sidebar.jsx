import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import api from '../services/api';
import { ChevronRight } from 'lucide-react';

const SidebarItem = ({ iconName, label, path }) => {
  const Icon = LucideIcons[iconName] || LucideIcons.HelpCircle;

  return (
    <NavLink 
      to={path}
      state={{ label }}
      className={({ isActive }) => 
        `flex items-center gap-5 px-3 py-2 rounded-xl cursor-pointer transition-colors ${
          isActive ? 'bg-yellow-50 font-bold text-yellow-700' : 'hover:bg-gray-100 text-gray-700'
        }`
      }
    >
      <Icon size={22} className="shrink-0" />
      <span className="text-[14px] truncate">{label}</span>
    </NavLink>
  );
};

const Sidebar = () => {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await api.get('/api/menus');
        setMenus(res.data);
      } catch (err) {
        console.error('Gagal mengambil menu sidebar:', err);
      }
    };
    fetchMenus();
  }, []);

  return (
    <div className="fixed left-0 top-14 w-60 h-[calc(100vh-56px)] bg-white hidden lg:flex flex-col px-3 py-2 gap-1 overflow-y-auto border-r border-gray-100 z-40">
      
      <SidebarItem iconName="Home" label="Home" path="/" />

      {menus.map((menu) => (
        <SidebarItem 
          key={menu.id} 
          iconName={menu.icon} 
          label={menu.label} 
          path={menu.path.startsWith('/') ? menu.path : `/${menu.path}`} 
        />
      ))}

      {menus.length > 0 && <hr className="border-gray-100 my-2" />}

      <div className="flex items-center gap-2 px-3 py-2 text-gray-900">
        <span className="text-[16px] font-semibold">Explore</span>
      </div>
      
      <SidebarItem iconName="History" label="History" path="/history" />
      <SidebarItem iconName="Clock" label="Watch Later" path="/watch-later" />
      <SidebarItem iconName="ThumbsUp" label="Liked videos" path="/liked" />

      <hr className="border-gray-100 my-2" />

      <NavLink 
        to="/admin"
        className={({ isActive }) => 
          `mt-auto flex items-center gap-5 px-3 py-2 rounded-xl transition-colors ${
            isActive ? 'bg-yellow-100 text-yellow-800 font-black' : 'hover:bg-gray-100 text-gray-600 font-medium'
          }`
        }
      >
        <LucideIcons.LayoutDashboard size={20} />
        <span className="text-[14px]">Admin Dashboard</span>
      </NavLink>
    </div>
  );
};

export default Sidebar;
