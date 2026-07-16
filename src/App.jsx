import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { User, ShieldAlert, Globe } from 'lucide-react';
import FanAssistant from './pages/FanAssistant';
import StaffDashboard from './pages/StaffDashboard';

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-background text-foreground">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3 font-bold text-2xl tracking-tight">
              <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
                <Globe size={20} className="text-white" />
              </div>
              <span>FIFA<span className="font-light ml-1 text-muted">Genie</span></span>
            </div>
            
            <nav className="flex items-center gap-2 bg-secondary p-1.5 rounded-2xl">
              <NavLink 
                to="/fan"
                className={({ isActive }) => 
                  `flex items-center gap-2 px-5 py-2.5 rounded-[14px] text-sm font-semibold transition-all ${
                    isActive ? 'bg-card text-white shadow-sm' : 'text-muted hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <User size={16} />
                Fan Mode
              </NavLink>
              <NavLink 
                to="/staff"
                className={({ isActive }) => 
                  `flex items-center gap-2 px-5 py-2.5 rounded-[14px] text-sm font-semibold transition-all ${
                    isActive ? 'bg-card text-white shadow-sm' : 'text-muted hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <ShieldAlert size={16} />
                Staff Mode
              </NavLink>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6 lg:p-8 flex flex-col items-center">
          <Routes>
            <Route path="/fan" element={<FanAssistant />} />
            <Route path="/staff" element={<StaffDashboard />} />
            <Route path="/" element={<Navigate to="/fan" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
