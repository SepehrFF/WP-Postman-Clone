import React, { useState } from 'react';
import UrlBar from './components/UrlBar';
import ResponsePanel from './components/ResponsePanel';
import RequestConfig from './components/RequestConfig';
import Sidebar from './components/Sidebar';
import TabBar from './components/TabBar';
import SettingsModal from './components/SettingsModal';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [vars, setVars] = useState<Record<string, string>>({ 
    base_url: 'https://jsonplaceholder.typicode.com' 
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`h-screen w-full flex overflow-hidden transition-colors duration-200 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 flex flex-col overflow-hidden z-10 relative`}>
        <Sidebar />
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-gray-900 text-white border-b border-gray-950 flex items-center justify-between px-4 shadow-sm z-20">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded hover:bg-gray-800 transition-colors text-gray-300">☰</button>
            <h1 className="font-bold text-lg tracking-wide border-l border-gray-700 pl-4">API Client</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-1.5 rounded-full hover:bg-gray-800 text-sm transition-colors">
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button onClick={() => setIsSettingsOpen(true)} className="px-4 py-1.5 text-sm font-medium border border-gray-600 hover:bg-gray-800 rounded transition-colors">
              Settings
            </button>
            
            {/* مودال اینجا در هدر قرار دارد تا به تمام متغیرهای بالا دسترسی داشته باشد */}
            <SettingsModal 
              isOpen={isSettingsOpen} 
              onClose={() => setIsSettingsOpen(false)} 
              vars={vars} 
              onSave={(newVars) => setVars(newVars)} 
            />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 flex flex-col items-center justify-start pt-10 gap-4">
           <TabBar />
           <UrlBar envVars={vars} />
           <RequestConfig />
           <ResponsePanel />
        </div>
      </main>
    </div>
  );
}