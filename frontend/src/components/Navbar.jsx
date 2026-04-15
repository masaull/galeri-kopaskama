import React from 'react';
import { Menu, Search, Mic, Video, Bell, User } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white flex justify-between items-center px-4 h-14 z-50 border-b border-gray-100">
      {/* Kiri: Menu & Logo */}
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Menu size={24} className="text-gray-900" />
        </button>
        <div className="flex flex-col cursor-pointer">
          <span className="text-xl font-bold tracking-tighter text-gray-900 leading-none">
            KOPASKAMA
          </span>
          <span className="text-[10px] font-semibold text-gray-500 mt-[-2px]">
            MAN 6 JOMBANG
          </span>
        </div>
      </div>

      {/* Tengah: Search Bar */}
      <div className="hidden md:flex flex-1 max-w-[720px] ml-10 items-center gap-4">
        <div className="flex flex-1 items-center bg-white border border-gray-300 rounded-full h-10 overflow-hidden shadow-inner focus-within:border-blue-500">
          <input
            type="text"
            placeholder="Search"
            className="flex-1 bg-transparent border-none outline-none px-4 text-gray-900 placeholder:text-gray-500"
          />
          <button className="bg-gray-50 px-5 h-full border-l border-gray-300 hover:bg-gray-100 transition-colors">
            <Search size={20} className="text-gray-700" />
          </button>
        </div>
        <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
          <Mic size={20} className="text-gray-900" />
        </button>
      </div>

      {/* Kanan: Icons & Profile */}
      <div className="flex items-center gap-3 md:gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-full hidden md:block transition-colors">
          <Video size={24} className="text-gray-900" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Bell size={24} className="text-gray-900" />
        </button>
        <button className="ml-1 w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-yellow-900 overflow-hidden shadow-sm">
          <User size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
