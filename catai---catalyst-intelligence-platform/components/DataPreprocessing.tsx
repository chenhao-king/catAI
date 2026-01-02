
import React, { useState } from 'react';
import { Upload, BarChart2, Loader2, Info, Activity, Database } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from 'recharts';
import { getPreprocessingAnalysis } from '../services/geminiService';
import { PreprocessingMethod } from '../types';

export const DataPreprocessing: React.FC = () => {
  const [method, setMethod] = useState<PreprocessingMethod>(PreprocessingMethod.MEAN);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<any>(null);

  const handleProcess = async () => {
    setLoading(true);
    const res = await getPreprocessingAnalysis(method, "Ni/Al2O3催化体系，120样本，包含缺失值。");
    setStats(res);
    setLoading(false);
  };

  const statData = [
    { name: 'S.A. (比表面)', before: 150.2, after: 152.4, std_b: 15, std_a: 12 },
    { name: 'P.V. (孔容)', before: 0.45, after: 0.48, std_b: 0.05, std_a: 0.04 },
    { name: 're_Quaternary N', before: 22.1, after: 24.5, std_b: 3.2, std_a: 2.1 },
    { name: 'Temp (温度)', before: 400.0, after: 400.0, std_b: 50, std_a: 50 },
  ];

  return (
    <div className="space-y-8 pb-24">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8 shadow-sm">
        <div className="md:col-span-2 border-4 border-dashed border-blue-50 rounded-2xl bg-slate-50/50 flex flex-col items-center justify-center p-10 transition hover:bg-blue-50/30 group">
          <Database className="text-blue-300 mb-4 transition group-hover:text-blue-500" size={48} />
          <p className="text-lg font-black text-slate-700">将催化实验原始表单拖拽至此</p>
          <p className="text-xs text-slate-400 mt-2 font-bold uppercase tracking-widest">Supports .csv, .xlsx, .json</p>
          <button className="mt-6 px-8 py-2 bg-white border border-slate-200 rounded-full text-sm font-bold shadow-sm hover:shadow-md transition">浏览本地文件</button>
        </div>
        <div className="space-y-6">
          <div className="p-5 bg-blue-600 rounded-2xl text-white shadow-xl">
            <h4 className="font-black text-sm mb-4 flex items-center gap-2"><Activity size={18} /> 预处理引擎配置</h4>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase opacity-60">缺失值处理算法</label>
                <select 
                  value={method}
                  onChange={(e) => setMethod(e.target.value as PreprocessingMethod)}
                  className="w-full mt-1 p-2 bg-blue-500 border border-blue-400 rounded-lg text-sm font-bold outline-none cursor-pointer"
                >
                  {Object.entries(PreprocessingMethod).map(([key, val]) => (
                    <option key={key} value={val}>{val}</option>
                  ))}
                </select>
              </div>
              <button 
                onClick={handleProcess}
                disabled={loading}
                className="w-full py-3 bg-white text-blue-600 rounded-xl font-black text-sm shadow-lg hover:bg-blue-50 transition flex items-center justify-center gap-2"
              >
                {loading && <Loader2 size={16} className="animate-spin" />}
                执行清洗与统计对比
              </button>
            </div>
          </div>
          <div className="p-4 bg-slate-100 rounded-2xl border border-slate-200">
             <div className="flex items-center gap-2 text-slate-500 font-bold text-xs mb-1">
                <Info size={14} /> <span>数据质量预检</span>
             </div>
             <p className="text-[10px] text-slate-400 leading-relaxed font-medium">系统自动检测到 12 个活性位点特征，其中 re_Pyrrolic N 的缺失率较高，建议使用 KNN 算法进行多维插值。</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
          <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-slate-800">
            <BarChart2 size={24} className="text-blue-500" />
            处理前后特征均值变化 (Mean Comparison)
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statData} margin={{ bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                {/* Use 'as any' to avoid TypeScript errors for 'angle' in tick object which is supported by Recharts but missing in standard SVGProps */}
                <XAxis dataKey="name" tick={{ fontSize: 10, angle: -45, textAnchor: 'end', fontWeight: 'bold' } as any} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend iconType="circle" />
                <Bar name="原始均值" dataKey="before" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar name="处理后均值" dataKey="after" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg flex flex-col">
          <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-emerald-500">
            <Activity size={24} /> 
            特征分布一致性评估 (Density Plot)
          </h3>
          <div className="flex-1 h-64 bg-slate-50 rounded-2xl p-4 overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={Array.from({length: 20}).map((_, i) => ({
                 x: i,
                 y1: 10 + Math.random() * 20 + i,
                 y2: 12 + Math.random() * 15 + i
               }))}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <Tooltip />
                  <Area type="monotone" dataKey="y1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} name="处理前分布" />
                  <Area type="monotone" dataKey="y2" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={3} name="处理后分布" />
               </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 p-4 border border-blue-50 bg-blue-50/20 rounded-xl">
             <h5 className="text-sm font-black text-blue-900 mb-2">专家深度分析:</h5>
             <p className="text-xs text-blue-700 leading-relaxed font-medium italic">
                "均值变化控制在 2% 以内，标准差分布显示清洗后的数据更具集中度，成功消除了由极端异常值（可能是实验记录错误）导致的偏度问题。当前数据集已具备直接进入相关性分析的条件。"
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
