import React, { useState, useEffect } from 'react';
import { Activity, Users, AlertTriangle, RefreshCw, Leaf, Zap, ChevronRight, BarChart3, Navigation } from 'lucide-react';
import { generateStaffInsights } from '../services/gemini';

const STADIUM_DATA = {
  crowdDensity: { northGate: 'High', southGate: 'Low', eastGate: 'Medium', westGate: 'Medium' },
  sustainability: { energyUsage: 'Optimal', wasteBinsCapacity: '78% Full' },
  incidents: 0
};

const StaffDashboard = () => {
  const [insights, setInsights] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const getInsights = async () => {
    setIsGenerating(true);
    try {
      const result = await generateStaffInsights(STADIUM_DATA);
      setInsights(result);
    } catch (error) {
      console.error('Staff Dashboard Error:', error);
      setInsights('Failed to generate insights. Please check connection.');
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    getInsights();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-[1600px] w-full h-[calc(100vh-140px)] flex flex-col gap-8 animate-fade-in">
      
      {/* Top Row: Header & KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Dashboard Header / Control Card */}
        <div className="clean-card p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-3 text-white">
              <Zap className="text-accent" size={24} />
              <span>Ops Center</span>
            </h2>
            <p className="text-muted text-sm mt-2">Real-time GenAI decision support</p>
          </div>
          <button className="btn btn-primary w-full mt-8" onClick={getInsights} disabled={isGenerating}>
            <RefreshCw size={18} className={isGenerating ? 'animate-spin' : ''} />
            <span>{isGenerating ? 'Analyzing...' : 'Refresh Insights'}</span>
          </button>
        </div>

        {/* KPI 1 */}
        <div className="interactive-card p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-secondary rounded-2xl text-primary"><Users size={24} /></div>
            <span className="text-xs font-bold bg-secondary text-primary px-3 py-1.5 rounded-full">+2% Expected</span>
          </div>
          <div className="mt-6">
            <p className="text-xs text-muted font-medium mb-2 uppercase tracking-wider">Total Attendance</p>
            <p className="text-4xl font-bold text-white tracking-tight">68,402</p>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="interactive-card p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-secondary rounded-2xl text-accent"><Activity size={24} /></div>
            <span className="text-xs font-bold bg-secondary text-accent px-3 py-1.5 rounded-full">Optimal Flow</span>
          </div>
          <div className="mt-6">
            <p className="text-xs text-muted font-medium mb-2 uppercase tracking-wider">Crowd Flow Rate</p>
            <p className="text-4xl font-bold text-white tracking-tight">Smooth</p>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="interactive-card p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-secondary rounded-2xl text-white"><Leaf size={24} /></div>
            <span className="text-xs font-bold bg-secondary text-white px-3 py-1.5 rounded-full">A+ Rating</span>
          </div>
          <div className="mt-6">
            <p className="text-xs text-muted font-medium mb-2 uppercase tracking-wider">Sustainability Index</p>
            <p className="text-4xl font-bold text-white tracking-tight">85%</p>
            <div className="w-full bg-secondary h-2 rounded-full mt-4 overflow-hidden">
              <div className="bg-primary w-[85%] h-full rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Map & Insights */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8 min-h-0">
        
        {/* Main Stadium Map */}
        <div className="lg:col-span-3 clean-card p-8 h-full flex flex-col relative overflow-hidden bg-secondary">
           <div className="flex items-center justify-between mb-6 relative z-20">
             <h3 className="text-xl font-bold text-white flex items-center gap-3">
               <Navigation size={20} className="text-muted"/> Live Heatmap
             </h3>
             <div className="flex gap-3">
               <span className="px-4 py-2 text-xs font-bold bg-card text-accent rounded-xl shadow-sm">High Density</span>
               <span className="px-4 py-2 text-xs font-bold bg-card text-primary rounded-xl shadow-sm">Low Density</span>
             </div>
           </div>

           <div className="absolute inset-0 opacity-[0.03] bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Soccer_field_-_empty.svg/1200px-Soccer_field_-_empty.svg.png')] bg-center bg-cover z-0"></div>
           
           <div className="flex-1 flex items-center justify-center z-10 w-full h-full p-4">
             <div className="relative w-full max-w-2xl h-full rounded-[2.5rem] flex items-center justify-center bg-card shadow-2xl overflow-hidden">
                <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-accent/20 to-transparent"></div>
                <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-primary/20 to-transparent"></div>
                
                <div className="text-center">
                  <span className="text-4xl font-black tracking-[0.5em] text-white/5 select-none">PITCH</span>
                </div>
                
                <div className="absolute top-10 flex flex-col items-center">
                  <span className="text-sm font-bold text-white bg-accent px-4 py-2 rounded-xl shadow-lg shadow-accent/20">North Gate (High Traffic)</span>
                </div>
                <div className="absolute bottom-10 flex flex-col items-center">
                  <span className="text-sm font-bold text-white bg-primary px-4 py-2 rounded-xl shadow-lg shadow-primary/20">South Gate (Clear)</span>
                </div>
             </div>
           </div>
        </div>

        {/* Sidebar: GenAI Insights */}
        <div className="lg:col-span-1 clean-card flex flex-col h-full overflow-hidden">
          <div className="p-6 bg-secondary">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-white flex items-center gap-3">
                <BarChart3 size={20} className="text-primary" />
                AI Insights
              </h3>
              <span className="indicator-live"></span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 scrollbar-hide space-y-4">
            {isGenerating ? (
              <div className="flex flex-col gap-4 animate-pulse">
                <div className="h-28 bg-secondary rounded-2xl w-full"></div>
                <div className="h-28 bg-secondary rounded-2xl w-full"></div>
                <div className="h-28 bg-secondary rounded-2xl w-full"></div>
              </div>
            ) : (
              insights.split('\n').map((line, i) => {
                if(!line.trim() || !line.includes('Insight')) return null;
                return (
                  <div key={i} className="interactive-card flex flex-col gap-3 p-5 group bg-secondary">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle size={16} className="text-accent" />
                        <span className="text-xs font-bold text-muted uppercase tracking-wider">Alert</span>
                      </div>
                      <ChevronRight size={16} className="text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-sm leading-relaxed text-white">
                      {line.replace(/^Insight \d+:\s*/, '')}
                    </p>
                  </div>
                )
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default StaffDashboard;
