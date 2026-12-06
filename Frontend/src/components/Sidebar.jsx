import React from 'react';
import { LayoutDashboard, BarChart2, Settings, Zap, Database } from 'lucide-react';

const NavItem = ({ icon: Icon, label, active = false, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
      active ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </div>
);

export const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-64 border-r border-slate-800 p-6 flex flex-col gap-8 h-screen sticky top-0">
      <div className="flex items-center gap-2 px-2">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <Zap size={20} fill="white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">CausalAI</span>
      </div>
      
      <nav className="flex flex-col gap-2">
        <NavItem icon={LayoutDashboard} label="Optimizer" active={activeTab === 'optimizer'} onClick={() => setActiveTab('optimizer')} />
        <NavItem icon={BarChart2} label="Uplift Reports" active={activeTab === 'reports'} onClick={() => setActiveTab('reports')} />
        <NavItem icon={Database} label="Data Sources" active={activeTab === 'sources'} onClick={() => setActiveTab('sources')} />
        <NavItem icon={Settings} label="Model Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
      </nav>

      <div className="mt-auto bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Model Status</p>
        <div className="flex items-center gap-2 mt-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-slate-300">CausalML Active</span>
        </div>
      </div>
    </div>
  );
};