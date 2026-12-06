import { TrendingUp, ShieldCheck } from 'lucide-react';

export const MetricCard = ({ title, value, isVerified }) => (
  <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl shadow-xl">
    <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider">{title}</p>
    <div className="flex items-center gap-3 mt-2">
      <h2 className="text-4xl font-bold text-white">{value}</h2>
      {isVerified && <ShieldCheck className="text-emerald-400" size={24} />}
    </div>
    <div className="mt-4 flex items-center text-emerald-400 text-sm font-medium">
      <TrendingUp size={16} className="mr-1" />
      <span>Causal Attribution Verified</span>
    </div>
  </div>
);