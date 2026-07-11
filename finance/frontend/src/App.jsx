import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`flex h-screen w-screen overflow-hidden transition-all duration-300 ${darkMode ? 'bg-[#0b1020] text-[#f3f4f6]' : 'bg-[#f8fafc] text-[#0f172a] light-mode'}`}>
      {/* Sidebar navigation */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} darkMode={darkMode} onThemeToggle={setDarkMode} />
      
      {/* Main Screen Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Dashboard activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}

export default App;
