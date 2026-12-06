import React, { useState } from 'react';
import { MetricCard } from './components/MetricCard';
import { BudgetSlider } from './components/BudgetSlider';
import { Sidebar } from './components/Sidebar';

const App = () => {
  const [activeTab, setActiveTab] = useState('optimizer');
  const [data, setData] = useState({ uplift: 0, revenue: 0, confidence: 0 });
  const [loading, setLoading] = useState(false);
  const [budgets, setBudgets] = useState({ fb: 150000, google: 200000 });

  const triggerAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8000/simulate?fb=${budgets.fb}&google=${budgets.google}`);
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error("Simulation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (activeTab === 'optimizer') {
      return (
        <div className="max-w-6xl mx-auto">
          <header className="mb-12">
            <h1 className="text-5xl font-black text-white">Market Intelligence v2.0</h1>
            <p className="text-slate-400 text-lg mt-3">Causal Inference Engine for Budget Optimization</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="space-y-8 bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
              <BudgetSlider label="Facebook Ads" value={budgets.fb} onChange={(v) => setBudgets({...budgets, fb: v})} />
              <BudgetSlider label="Google Search" value={budgets.google} onChange={(v) => setBudgets({...budgets, google: v})} />
              <button 
                onClick={triggerAnalysis} 
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-white transition-all shadow-lg active:scale-95"
              >
                {loading ? "Calculating Uplift..." : "Run Causal Model"}
              </button>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 h-fit">
              <MetricCard title="Incremental Uplift" value={`${data.uplift}%`} isVerified={true} />
              <MetricCard title="Projected ROI" value={`$${data.revenue.toLocaleString()}`} isVerified={data.confidence > 0.9} />
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <h2 className="text-3xl font-bold uppercase tracking-tighter">{activeTab.replace('-', ' ')}</h2>
        <p className="mt-2 italic">Module available in next sprint.</p>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-12 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;