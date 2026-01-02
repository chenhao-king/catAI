
import React, { useState } from 'react';
import { Sparkles, Loader2, ListChecks, Target } from 'lucide-react';
import { getOptimizationRecommendation } from '../services/geminiService';

export const OptimizationPanel: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const handleOptimize = async () => {
    setLoading(true);
    try {
      const rec = await getOptimizationRecommendation(
        "当前最佳: 85% 转化率 @ 400C, 5wt% Ni负载。观察到当温度 > 420C 时选择性下降。",
        "在保持选择性 > 90% 的前提下最大化转化率",
        "温度范围 < 500C, Ni负载量 1-10wt%"
      );
      setRecommendation(rec);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Target size={20} className="text-blue-500" />
              优化目标设置
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-500">主要优化指标</label>
                <select className="mt-1 block w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                  <option>最大化转化率</option>
                  <option>最大化选择性</option>
                  <option>最小化成本</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-blue-600" />
                <span className="text-sm">启用人机协同约束</span>
              </div>
              <button 
                onClick={handleOptimize}
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:shadow-lg transition disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                智能推荐新配方
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ListChecks size={20} className="text-emerald-500" />
              搜索空间约束
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Ni 负载量', range: '1.0 - 10.0 %' },
                { label: '反应温度', range: '250 - 500 °C' },
                { label: '反应压力', range: '1 - 50 bar' },
                { label: '前驱体', options: '硝酸盐, 醋酸盐' }
              ].map((item, i) => (
                <div key={i} className="flex justify-between text-sm py-2 border-b border-slate-50">
                  <span className="text-slate-500">{item.label}</span>
                  <span className="font-medium text-slate-800">{item.range || item.options}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          {recommendation ? (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 min-h-[400px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800">AI 推荐的下一组实验参数</h3>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider">
                  推荐置信度: 84%
                </span>
              </div>
              <div className="prose prose-slate max-w-none">
                <div className="whitespace-pre-wrap leading-relaxed text-slate-600">
                  {recommendation}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-12 text-center h-full">
              <Sparkles size={48} className="text-slate-200 mb-4" />
              <p className="text-slate-400 font-medium max-w-xs">
                在左侧配置优化目标和约束条件，系统将利用贝叶斯策略为您生成下一组最具潜力的实验配方。
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
