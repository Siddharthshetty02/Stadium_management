import React, { useState, useEffect, useCallback } from 'react';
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

  const getInsights = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    getInsights();
  }, [getInsights]);

  return (
    <main aria-label="Staff Dashboard" className="max-w-[1600px] w-full h-[calc(100vh-140px)] flex flex-col gap-8 animate-fade-in">
      
      {/* Top Row: Header & KPIs */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-8" aria-label="Key Performance Indicators">
        
        {/* Dashboard Header / Control Card */}
        <header className="clean-card p-8 flex flex-col justify-between" aria-labelledby="ops-center-title">
          <div>
            <h1 id="ops-center-title" className="text-2xl font-bold flex items-center gap-3 text-white">
              <Zap className="text-accent" size={24} aria-hidden="true" />
              <span>Ops Center</span>
            </h1>
            <p className="text-muted text-sm mt-2">Real-time GenAI Operational Intelligence</p>
          </div>
          <button 
            type="button"
            className="btn btn-primary w-full mt-8 focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary focus:outline-none" 
            onClick={getInsights} 
            disabled={isGenerating}
            aria-label="Refresh AI Insights"
          >
            <RefreshCw size={18} className={isGenerating ? 'animate-spin' : ''} aria-hidden="true" />
            <span>{isGenerating ? 'Analyzing...' : 'Refresh Insights'}</span>
          </button>
        </header>

        {/* KPI 1 */}
        <article className="interactive-card p-8 flex flex-col justify-between focus:ring-2 focus:ring-primary focus:outline-none" tabIndex={0} aria-labelledby="kpi-attendance">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-secondary rounded-2xl text-primary" aria-hidden="true"><Users size={24} /></div>
            <span className="text-xs font-bold bg-secondary text-primary px-3 py-1.5 rounded-full" aria-label="2% above expected">+2% Expected</span>
          </div>
          <div className="mt-6">
            <h2 id="kpi-attendance" className="text-xs text-muted font-medium mb-2 uppercase tracking-wider">Total Attendance</h2>
            <p className="text-4xl font-bold text-white tracking-tight">68,402</p>
          </div>
        </article>

        {/* KPI 2 */}
        <article className="interactive-card p-8 flex flex-col justify-between focus:ring-2 focus:ring-primary focus:outline-none" tabIndex={0} aria-labelledby="kpi-flow">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-secondary rounded-2xl text-accent" aria-hidden="true"><Activity size={24} /></div>
            <span className="text-xs font-bold bg-secondary text-accent px-3 py-1.5 rounded-full">Optimal Flow</span>
          </div>
          <div className="mt-6">
            <h2 id="kpi-flow" className="text-xs text-muted font-medium mb-2 uppercase tracking-wider">Crowd Flow Rate</h2>
            <p className="text-4xl font-bold text-white tracking-tight">Smooth</p>
          </div>
        </article>

        {/* KPI 3 */}
        <article className="interactive-card p-8 flex flex-col justify-between focus:ring-2 focus:ring-primary focus:outline-none" tabIndex={0} aria-labelledby="kpi-sustainability">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-secondary rounded-2xl text-white" aria-hidden="true"><Leaf size={24} /></div>
            <span className="text-xs font-bold bg-secondary text-white px-3 py-1.5 rounded-full">A+ Rating</span>
          </div>
          <div className="mt-6">
            <h2 id="kpi-sustainability" className="text-xs text-muted font-medium mb-2 uppercase tracking-wider">Sustainability Index</h2>
            <p className="text-4xl font-bold text-white tracking-tight">85%</p>
            <div className="w-full bg-secondary h-2 rounded-full mt-4 overflow-hidden" role="progressbar" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
              <div className="bg-primary w-[85%] h-full rounded-full"></div>
            </div>
          </div>
        </article>
      </section>

      {/* Bottom Row: Map & Insights */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8 min-h-0">
        
        {/* Main Stadium Map */}
        <section className="lg:col-span-3 clean-card p-8 h-full flex flex-col relative overflow-hidden bg-secondary" aria-label="Stadium Heatmap">
           <header className="flex items-center justify-between mb-6 relative z-20">
             <h2 className="text-xl font-bold text-white flex items-center gap-3">
               <Navigation size={20} className="text-muted" aria-hidden="true"/> Live Heatmap
             </h2>
             <div className="flex gap-3" aria-hidden="true">
               <span className="px-4 py-2 text-xs font-bold bg-card text-accent rounded-xl shadow-sm">High Density</span>
               <span className="px-4 py-2 text-xs font-bold bg-card text-primary rounded-xl shadow-sm">Low Density</span>
             </div>
           </header>

           <div className="absolute inset-0 opacity-[0.03] bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Soccer_field_-_empty.svg/1200px-Soccer_field_-_empty.svg.png')] bg-center bg-cover z-0" aria-hidden="true"></div>
           
           <div className="flex-1 flex items-center justify-center z-10 w-full h-full p-4" aria-label="Interactive map representation">
             <div className="relative w-full max-w-2xl h-full rounded-[2.5rem] flex items-center justify-center bg-card shadow-2xl overflow-hidden">
                <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-accent/20 to-transparent" aria-hidden="true"></div>
                <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-primary/20 to-transparent" aria-hidden="true"></div>
                
                <div className="text-center">
                  <span className="text-4xl font-black tracking-[0.5em] text-white/5 select-none" aria-hidden="true">PITCH</span>
                </div>
                
                <div className="absolute top-10 flex flex-col items-center">
                  <span className="text-sm font-bold text-white bg-accent px-4 py-2 rounded-xl shadow-lg shadow-accent/20">North Gate (High Traffic)</span>
                </div>
                <div className="absolute bottom-10 flex flex-col items-center">
                  <span className="text-sm font-bold text-white bg-primary px-4 py-2 rounded-xl shadow-lg shadow-primary/20">South Gate (Clear)</span>
                </div>
             </div>
           </div>
        </section>

        {/* Sidebar: GenAI Insights */}
        <aside className="lg:col-span-1 clean-card flex flex-col h-full overflow-hidden" aria-label="AI Generated Insights">
          <header className="p-6 bg-secondary">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg text-white flex items-center gap-3">
                <BarChart3 size={20} className="text-primary" aria-hidden="true" />
                AI Insights
              </h2>
              <span className="indicator-live" aria-hidden="true" title="Live connection"></span>
            </div>
          </header>
          
          <div className="flex-1 overflow-y-auto p-6 scrollbar-hide space-y-4" aria-live="polite" role="status">
            {isGenerating ? (
              <div className="flex flex-col gap-4 animate-pulse" aria-label="Loading insights">
                <div className="h-28 bg-secondary rounded-2xl w-full"></div>
                <div className="h-28 bg-secondary rounded-2xl w-full"></div>
                <div className="h-28 bg-secondary rounded-2xl w-full"></div>
              </div>
            ) : (
              insights.split('\n').map((line, i) => {
                if(!line.trim() || !line.includes('Insight')) return null;
                return (
                  <article key={i} className="interactive-card flex flex-col gap-3 p-5 group bg-secondary focus:ring-2 focus:ring-primary focus:outline-none" tabIndex={0}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle size={16} className="text-accent" aria-hidden="true" />
                        <span className="text-xs font-bold text-muted uppercase tracking-wider">Alert</span>
                      </div>
                      <ChevronRight size={16} className="text-muted opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                    </div>
                    <p className="text-sm leading-relaxed text-white">
                      {line.replace(/^Insight \d+:\s*/, '')}
                    </p>
                  </article>
                )
              })
            )}
          </div>
        </aside>

      </div>
    </main>
  );
};

export default StaffDashboard;
