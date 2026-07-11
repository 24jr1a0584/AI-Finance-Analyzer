import React from 'react';
import { Bell, Upload, Search, ChevronDown } from 'lucide-react';

export default function Navbar({ onUploadClick, onProfileClick }) {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 border-b border-white/5 bg-slate-950/40 backdrop-blur-md sticky top-0 z-40">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
        <p className="text-xs text-gray-400 mt-1 font-light">Welcome back! Here's your financial overview.</p>
      </div>

      <div className="flex items-center justify-end gap-4 self-stretch md:self-auto">
        {/* Search Bar */}
        <div className="relative hidden lg:block">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search transactions..."
            className="w-64 bg-slate-900/60 border border-white/5 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/20 transition-all"
          />
        </div>

        {/* Upload Button */}
        <button
          onClick={onUploadClick}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 hover:scale-102 active:scale-98 transition-all duration-300 text-white font-medium text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-purple-500/20"
        >
          <Upload className="h-4 w-4" />
          <span>Upload CSV</span>
        </button>

        {/* Notification Bell */}
        <button className="relative p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-gray-400 hover:text-white hover:border-white/10 hover:scale-105 active:scale-95 transition-all">
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-slate-950 animate-pulse"></span>
          <Bell className="h-4 w-4" />
        </button>

        {/* User profile dropdown */}
        <div 
          onClick={onProfileClick}
          className="flex items-center gap-2 bg-slate-900/60 border border-white/5 px-3 py-1.5 rounded-xl cursor-pointer hover:border-white/10 hover:bg-slate-900/80 transition-all"
        >
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-semibold shadow-inner">
            K
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-medium text-white flex items-center gap-1">
              <span>konduru hema sai vaishnavi</span>
              <ChevronDown className="h-3 w-3 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
