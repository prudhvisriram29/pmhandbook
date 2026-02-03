
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import MetricPage from './pages/MetricPage';
import FrameworkPage from './pages/FrameworkPage';
import DomainPage from './pages/DomainPage';
import UseCasePage from './pages/UseCasePage';
import TimeWindowsPage from './pages/TimeWindowsPage';
import LeadingLaggingPage from './pages/LeadingLaggingPage';
import VanityActionablePage from './pages/VanityActionablePage';
import InputOutputPage from './pages/InputOutputPage';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <Router>
      <div className="flex min-h-screen bg-white dark:bg-slate-900 transition-colors duration-200">
        <Sidebar 
          darkMode={darkMode} 
          onToggleDarkMode={toggleDarkMode} 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        
        {/* Mobile Backdrop */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <main className="flex-1 overflow-x-hidden">
          {/* Mobile Header */}
          <div className="md:hidden p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-30 transition-colors">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-[10px]">M</div>
              Handbook
            </span>
            <div className="flex items-center gap-2">
               <button 
                 onClick={toggleDarkMode} 
                 className="p-2 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg bg-slate-100 dark:bg-slate-800"
                 aria-label="Toggle Dark Mode"
               >
                 {darkMode ? '☀️' : '🌙'}
               </button>
               <button 
                 onClick={() => setIsSidebarOpen(true)}
                 className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
               >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
               </button>
            </div>
          </div>
          
          <div className="min-h-screen">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/metric/:id" element={<MetricPage />} />
              <Route path="/framework/:id" element={<FrameworkPage />} />
              <Route path="/domain/:id" element={<DomainPage />} />
              <Route path="/use-case/:id" element={<UseCasePage />} />
              <Route path="/concepts/time-windows" element={<TimeWindowsPage />} />
              <Route path="/concepts/leading-lagging" element={<LeadingLaggingPage />} />
              <Route path="/concepts/vanity-actionable" element={<VanityActionablePage />} />
              <Route path="/concepts/input-output" element={<InputOutputPage />} />
            </Routes>
          </div>
          
          <footer className="py-12 px-6 border-t border-slate-100 dark:border-slate-800 mt-20 transition-colors">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-sm text-slate-400 dark:text-slate-500">
                &copy; {new Date().getFullYear()} Product Metrics Handbook. Documentation-style calculator platform.
                <br />All calculations are purely deterministic, formula-based, and transparent.
              </p>
            </div>
          </footer>
        </main>
      </div>
    </Router>
  );
};

export default App;
