
import React, { useState } from 'react';
import { Cpu, Play, CheckSquare, Radar, ChevronRight, BarChartHorizontal, Loader2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';
import { getIntelligentModeling } from '../services/geminiService';
import { TaskType } from '../types';

const MODELS = [
  'Random Forest', 'CatBoost', 'Gradient Boosting', 'LightGBM', 'KNN', 'XGBoost', 
  'SVR (RBF)', 'ElasticNet', 'Ridge (L2)', 'Gaussian Process', 'Lasso (L1)', 'Linear Regression', 'Neural Network'
];

export const ModelTraining: React.FC = () => {
  const [selectedModels, setSelectedModels] = useState<string[]>(['Random Forest', 'CatBoost', 'XGBoost', 'LightGBM']);
  const [cvType, setCvType] = useState('Leave-One-Out (LOOCV)');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleModel = (m: string) => {
    setSelectedModels(prev => prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m]);
  };

  const handleTrain = async () => {
    setLoading(true);
    const res = await getIntelligentModeling(selectedModels, "Catalyst_Deep_Study_V2", cvType);
    // 按照R2排序，模拟用户上传的图片效果
    setResults([...res].sort((a, b) => b.metrics.r2 - a.metrics.r2));
    setLoading(false);
  };

  const getBarColor = (index: number) => {
    const colors = ['#4338ca', '#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe'];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white p-6 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-6 shadow-sm">
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-bold flex items-center gap-2 text-slate-700">
            <CheckSquare size={18} className="text-blue-600" /> 选择机器学习模型集 (勾选并发训练)
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {MODELS.map(m => (
              <label key={m} className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition text-xs font-bold ${selectedModels.includes(m) ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
                <input 
                  type="checkbox" 
                  checked={selectedModels.includes(m)} 
                  onChange={() => toggleModel(m)}
                  className="hidden"
                />
                {m}
              </label>
            ))}
          </div>
        </div>
        <div className="md:col-span-1 space-y-4">
          <h4 className="font-bold text-slate-700">交叉验证策略</h4>
          <select 
            className="w-full p-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none" 
            value={cvType} 
            onChange={(e) => setCvType(e.target.value)}
          >
            <option>Leave-One-Out (LOOCV)</option>
            <option>5-Fold 交叉验证</option>
            <option>10-Fold 交叉验证</option>
            <option>80/20 Hold-out 验证</option>
          </select>
          <div className="p-3 bg-blue-50 rounded-lg text-[10px] text-blue-600 font-bold border border-blue-100 italic">
            * 留一法 (LOOCV) 对于小样本催化数据具有极高的稳健性。
          </div>
        </div>
        <div className="md:col-span-1 flex flex-col justify-end">
          <button 
            onClick={handleTrain}
            disabled={loading || selectedModels.length === 0}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-black text-lg shadow-xl shadow-blue-200 hover:scale-[1.02] transition disabled:opacity-50"
          >
            {loading ? <div className="flex items-center gap-2"><Loader2 size={24} className="animate-spin" /> 并发训练中...</div> : '启动全模型竞演'}
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
          <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-slate-800">
            <BarChartHorizontal size={26} className="text-indigo-600" />
            综合模型对比性能看板 (LOOCV R²)
          </h3>
          <div className="h-[500px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={results} layout="vertical" margin={{ left: 100 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" domain={[-0.2, 0.6]} tick={{fontSize: 10}} />
                <YAxis dataKey="modelName" type="category" tick={{fontSize: 11, fontWeight: 'bold'}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  content={({active, payload}) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl text-xs font-bold shadow-2xl">
                          <p className="mb-1 text-blue-400">{data.modelName}</p>
                          <p>R² Score: {data.metrics.r2.toFixed(3)}</p>
                          <p className="text-slate-400 mt-1 font-normal italic">MSE: {data.metrics.mse.toFixed(4)}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="metrics.r2" radius={[0, 4, 4, 0]} label={{ position: 'right', fontSize: 10, fontWeight: 'bold' }}>
                  {results.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getBarColor(index)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {results.map((r, i) => (
          <div key={i} className={`p-5 rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${i === 0 ? 'border-amber-400 ring-2 ring-amber-50' : 'border-slate-100'}`}>
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-black text-slate-800 text-sm truncate">{r.modelName}</h4>
              {i === 0 && <span className="bg-amber-100 text-amber-700 text-[10px] px-2 py-0.5 rounded font-black">冠军模型</span>}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-slate-50 p-2 rounded text-center">
                <p className="text-[10px] font-bold text-slate-400">R²</p>
                <p className="text-sm font-black text-blue-600">{r.metrics.r2.toFixed(3)}</p>
              </div>
              <div className="bg-slate-50 p-2 rounded text-center">
                <p className="text-[10px] font-bold text-slate-400">RMSE</p>
                <p className="text-sm font-black text-slate-600">{r.metrics.rmse.toFixed(3)}</p>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-2 italic">“{r.explanation}”</p>
          </div>
        ))}
      </div>
    </div>
  );
};
