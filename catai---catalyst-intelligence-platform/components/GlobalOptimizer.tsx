
import React, { useState } from 'react';
import { Target, Cpu, TrendingDown, Award, Loader2, Compass, Share2 } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ScatterChart, Scatter, ZAxis, Cell } from 'recharts';
import { GlobalOptimizer as OptType } from '../types';

export const GlobalOptimizerView: React.FC = () => {
  const [opt, setOpt] = useState(OptType.BAYESIAN);
  const [loading, setLoading] = useState(false);
  const [finished, setFinished] = useState(false);

  const mockFitness = Array.from({length: 25}).map((_, i) => ({
    iter: i + 1,
    loss: 1 - (Math.log(i + 1) / 3.5) + Math.random() * 0.03
  }));

  const mockSpace = Array.from({length: 50}).map((_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    z: Math.random() * 1000,
    best: i > 40
  }));

  return (
    <div className="space-y-8 pb-24">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-slate-800">
          <Target size={26} className="text-red-500" /> 
          高级全局优化引擎 (Bayesian & DSO 算法)
        </h3>
        <div className="flex flex-wrap gap-4 mb-10">
          {Object.values(OptType).map(o => (
            <button 
              key={o} 
              onClick={() => setOpt(o)}
              className={`px-10 py-4 rounded-2xl border-2 text-sm font-black transition-all ${opt === o ? 'bg-slate-900 text-white border-slate-900 shadow-2xl scale-105' : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100'}`}
            >
              {o}
            </button>
          ))}
        </div>
        <div className="p-8 bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl flex items-center justify-between shadow-2xl overflow-hidden relative border border-white/10">
           <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
           <div className="relative z-10 flex flex-col gap-2">
             <div className="flex items-center gap-2 text-emerald-400 font-black uppercase text-xs tracking-widest">
                <Compass size={14} className="animate-spin" /> Engine Ready for Deployment
             </div>
             <p className="text-slate-300 text-lg font-bold">
               当前配置: <span className="text-white font-black underline decoration-blue-500 underline-offset-4">{opt}</span>
             </p>
             <p className="text-xs text-slate-500 font-mono">Parallel Execution | Bayesian Multi-Objective Search</p>
           </div>
           <button 
            onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setFinished(true); }, 2500); }}
            className="relative z-10 px-12 py-5 bg-white text-slate-900 rounded-2xl font-black text-xl hover:bg-blue-50 transition shadow-2xl active:scale-95 group"
           >
             {loading ? <div className="flex items-center gap-2"><Loader2 size={24} className="animate-spin" /> 算法寻优中...</div> : '启动智能配方推荐'}
           </button>
        </div>
      </div>

      {finished && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-xl">
             <h4 className="font-black mb-8 flex items-center gap-3 text-slate-700">
               <TrendingDown size={22} className="text-red-500" /> 
               优化收敛历程 (Loss Minimization Path)
             </h4>
             <div className="h-80">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={mockFitness}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="iter" tick={{fontSize: 10}} label={{ value: 'Iteration', position: 'insideBottom', offset: -5, fontSize: 10 }} />
                    <YAxis label={{ value: 'Fitness Score', angle: -90, position: 'insideLeft', style: {fontWeight: 'bold', fontSize: 10} }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="loss" stroke="#3b82f6" strokeWidth={4} fill="url(#colorLoss)" />
                    <defs>
                      <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                 </AreaChart>
               </ResponsiveContainer>
             </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl flex flex-col">
             <h4 className="font-black mb-8 flex items-center gap-3 text-slate-700">
               <Share2 size={22} className="text-indigo-500" /> 
               多维参数空间搜索轨迹
             </h4>
             <div className="flex-1 h-80 relative bg-slate-950 rounded-2xl p-4 border border-slate-800 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="1 1" stroke="#334155" />
                    <XAxis type="number" dataKey="x" hide />
                    <YAxis type="number" dataKey="y" hide />
                    <ZAxis type="number" dataKey="z" range={[20, 400]} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Search Trial" data={mockSpace}>
                      {mockSpace.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.best ? '#10b981' : '#3b82f6'} opacity={entry.best ? 1 : 0.3} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
                <div className="absolute top-4 right-4 text-[8px] font-black text-slate-500 tracking-tighter uppercase">Algorithm Search Density Map</div>
             </div>
             <div className="p-5 bg-emerald-50 rounded-2xl border-2 border-emerald-200 shadow-sm animate-pulse">
                <h5 className="font-black text-emerald-900 text-sm mb-2 flex items-center gap-2"><Award size={18} /> 全局最优实验配方 (Global Best)</h5>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-2 bg-white rounded-lg border border-emerald-100">
                    <p className="text-[10px] font-bold text-emerald-400 uppercase">re_Quaternary N</p>
                    <p className="text-xl font-black text-emerald-900">32.48 %</p>
                  </div>
                  <div className="p-2 bg-white rounded-lg border border-emerald-100">
                    <p className="text-[10px] font-bold text-emerald-400 uppercase">GHSV / Temp</p>
                    <p className="text-xl font-black text-emerald-900">8.2k / 415</p>
                  </div>
                </div>
                <p className="mt-3 text-[10px] text-emerald-600 font-bold italic text-center">系统预测提升潜力: +14.2%</p>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};
