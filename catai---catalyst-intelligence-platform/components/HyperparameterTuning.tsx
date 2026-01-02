
import React, { useState } from 'react';
import { Wand2, TrendingUp, History, Zap, CheckCircle2, Radar } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as RadarLine } from 'recharts';
import { TuningMethod } from '../types';

export const HyperparameterTuning: React.FC = () => {
  const [method, setMethod] = useState(TuningMethod.GRID_SEARCH);
  const [loading, setLoading] = useState(false);
  const [showRes, setShowRes] = useState(false);

  const mockIter = [
    { iter: 1, acc: 0.75, val: 0.72 },
    { iter: 2, acc: 0.78, val: 0.75 },
    { iter: 3, acc: 0.82, val: 0.80 },
    { iter: 4, acc: 0.81, val: 0.79 },
    { iter: 5, acc: 0.85, val: 0.82 },
    { iter: 6, acc: 0.88, val: 0.85 },
    { iter: 7, acc: 0.87, val: 0.86 },
    { iter: 8, acc: 0.93, val: 0.89 },
  ];

  const radarData = [
    { subject: 'R2', before: 0.75, after: 0.93 },
    { subject: 'MSE', before: 0.60, after: 0.85 },
    { subject: 'RMSE', before: 0.65, after: 0.88 },
    { subject: 'MAE', before: 0.70, after: 0.91 },
    { subject: 'F1', before: 0.72, after: 0.90 },
  ];

  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-8 shadow-sm">
        <div className="flex-1 space-y-6">
          <h3 className="text-xl font-black flex items-center gap-3"><Zap size={24} className="text-amber-500" /> 超参数优化引擎控制台</h3>
          <div className="grid grid-cols-3 gap-3">
            {Object.values(TuningMethod).map(m => (
              <button 
                key={m} 
                onClick={() => setMethod(m)}
                className={`p-4 text-xs font-black rounded-xl border-2 transition ${method === m ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-inner' : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200'}`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <h5 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-widest">搜索空间定义</h5>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="flex justify-between"><span>学习率 (LR):</span> <span className="font-mono text-blue-600">0.001-0.2</span></div>
              <div className="flex justify-between"><span>树深度 (Depth):</span> <span className="font-mono text-blue-600">3-18</span></div>
              <div className="flex justify-between"><span>正则化系数 (L2):</span> <span className="font-mono text-blue-600">0.01-1.0</span></div>
              <div className="flex justify-between"><span>迭代步长:</span> <span className="font-mono text-blue-600">100-1000</span></div>
            </div>
          </div>
          <button 
            onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setShowRes(true); }, 2000); }}
            className="w-full py-4 bg-slate-900 text-white rounded-xl font-black text-lg hover:shadow-2xl transition-all"
          >
            {loading ? '全域搜索优化中...' : '启动大规模超参数寻优'}
          </button>
        </div>
        <div className="w-full md:w-[400px] bg-slate-900 rounded-2xl p-6 shadow-2xl">
          <h4 className="font-bold text-emerald-400 mb-4 flex items-center gap-2 text-sm uppercase">Optimization Logs</h4>
          <div className="text-[10px] font-mono text-slate-500 h-[280px] overflow-y-auto space-y-2 custom-scrollbar">
            <p className="text-emerald-500/80">[SYSTEM] 初始化搜索拓扑...</p>
            <p>[ENGINE] 发现潜在局部最优解 @ Iter 3...</p>
            <p>[ENGINE] 激活遗传变异因子 (Mutation Rate: 0.15)</p>
            <p>[ENGINE] 模型校验通过 (Validated Score: 0.88)</p>
            {showRes && (
              <>
                <p className="text-emerald-400 font-bold">[SUCCESS] 搜索完成！精度提升 24%</p>
                <p className="text-blue-400">BEST: max_depth=12, reg_l2=0.45</p>
              </>
            )}
          </div>
        </div>
      </div>

      {showRes && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
            <h3 className="text-lg font-black mb-6 flex items-center gap-2"><TrendingUp size={20} className="text-blue-500" /> 优化收敛曲线 (训练 vs 验证)</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockIter}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="iter" tick={{fontSize: 10}} />
                  <YAxis domain={[0.6, 1.0]} />
                  <Tooltip />
                  <Legend />
                  <Line name="训练精度" type="monotone" dataKey="acc" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6 }} />
                  <Line name="验证精度" type="monotone" dataKey="val" stroke="#10b981" strokeWidth={3} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
            <h3 className="text-lg font-black mb-6 flex items-center gap-2"><Radar size={20} className="text-purple-500" /> 模型全方位性能提升对比</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <PolarRadiusAxis angle={30} domain={[0, 1]} />
                  <RadarLine name="调优前" dataKey="before" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.2} />
                  <RadarLine name="调优后 (CatAI Optimize)" dataKey="after" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
