import React from 'react';
import { 
  LayoutDashboard, 
  Receipt, 
  BarChart3, 
  PiggyBank, 
  Target, 
  Cpu, 
  FileText, 
  Settings, 
  Crown,
  Moon,
  Sun
} from 'lucide-react';

export default function Sidebar({ activeTab, onTabChange, darkMode, onThemeToggle }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', name: 'Transactions', icon: Receipt },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'budgets', name: 'Budgets', icon: PiggyBank },
    { id: 'goals', name: 'Goals', icon: Target },
    { id: 'insights', name: 'AI Insights', icon: Cpu },
    { id: 'reports', name: 'Reports', icon: FileText },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-950/80 border-r border-white/5 flex flex-col h-screen sticky top-0 shrink-0 z-30">
      {/* Brand logo */}
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/20 text-white">
          <Cpu className="h-5 w-5 animate-pulse" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-white tracking-tight leading-none text-transform-none">aifinance</h2>
          <span className="text-[10px] text-purple-400 font-medium tracking-widest uppercase">Advisor</span>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-medium transition-all duration-200 group relative ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/10 text-white border-l-4 border-purple-500 pl-3'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent'
              }`}
            >
              <Icon className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${
                isActive ? 'text-purple-400' : 'text-gray-500 group-hover:text-gray-300'
              }`} />
              <span>{item.name}</span>
              {isActive && (
                <span className="absolute right-4 h-1.5 w-1.5 rounded-full bg-purple-400 animate-ping"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Upgrade card */}
      <div className="px-4 py-4 border-t border-white/5">
        <div className="glass-panel p-4 rounded-2xl relative overflow-hidden group">
          {/* Subtle background glow */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all duration-300"></div>
          
          <div className="h-8 w-8 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 mb-3">
            <Crown className="h-4 w-4" />
          </div>
          <h3 className="text-xs font-semibold text-white">Upgrade to Pro</h3>
          <p className="text-[10px] text-gray-400 mt-1 font-light leading-relaxed">
            Unlock advanced insights, predictions and more.
          </p>
          <button className="w-full mt-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-[10px] font-bold py-2 px-3 rounded-xl transition-all duration-300 shadow-md shadow-purple-500/15">
            Upgrade Now
          </button>
        </div>
      </div>

      {/* Dark Mode toggle & profile */}
      <div className="p-4 border-t border-white/5 flex items-center justify-between gap-4 bg-slate-950/40">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-white text-xs font-semibold">
            KH
          </div>
          <div className="text-left">
            <h4 className="text-[11px] font-bold text-white leading-none">konduru hema sai vaishnavi</h4>
            <span className="text-[9px] text-purple-400 mt-0.5 block font-medium">Premium User</span>
          </div>
        </div>

        {/* Toggle switch */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-white/5 p-1 rounded-xl">
          <button 
            onClick={() => onThemeToggle && onThemeToggle(true)}
            className={`p-1 rounded-lg transition-all ${darkMode ? 'text-purple-400 bg-white/5' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Moon className="h-3.5 w-3.5" />
          </button>
          <button 
            onClick={() => onThemeToggle && onThemeToggle(false)}
            className={`p-1 rounded-lg transition-all ${!darkMode ? 'text-purple-400 bg-white/5' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Sun className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
