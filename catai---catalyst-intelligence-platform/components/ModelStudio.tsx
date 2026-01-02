
import React, { useState } from 'react';
import { Play, Loader2, Target, BarChart3, BrainCircuit, Info, ShieldCheck } from 'lucide-react';
import { getIntelligentModeling } from '../services/geminiService';
import { TaskType, ModelResult } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

export const ModelStudio: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ModelResult | null>(null);
  const [taskType, setTaskType] = useState<TaskType>(TaskType.REGRESSION);

  const runModeling = async () => {
    setLoading(true);
    try {
      // Fix: Passed an array for models and corrected the arguments order
      const res = await getIntelligentModeling(
        ["Random Forest", "XGBoost", "Gradient Boosting"],
        "Ni_Al2O3_Hydrogenation_V2: [Ni负载量, Al2O3表面积, 温度, 压力, 转化率, 选择性]",
        taskType
      );
      // Fix: getIntelligentModeling returns an array, so we pick the first one for individual display
      if (res && res.length > 0) {
        setResult(res[0]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-wrap items-end gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-500">目标特征</label>
          <select className="block w-48 p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
            <option>转化率 (%)</option>
            <option>选择性 (%)</option>
            <option>产率 (%)</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-500">任务类型</label>
          <div className="flex gap-2">
            <button 
              onClick={() => setTaskType(TaskType.REGRESSION)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${taskType === TaskType.REGRESSION ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              回归分析
            </button>
            <button 
              onClick={() => setTaskType(TaskType.CLASSIFICATION)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${taskType === TaskType.CLASSIFICATION ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              分类预测
            </button>
          </div>
        </div>
        <button 
          onClick={runModeling}
          disabled={loading}
          className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg font-bold flex items-center gap-2 hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} />}
          开始训练与验证
        </button>
      </div>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Target size={20} className="text-blue-500" />
                模型性能评估: {result.modelName}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {result.metrics.r2 !== undefined && (
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-xs text-slate-400 font-bold uppercase">R² (决定系数)</p>
                    <p className="text-2xl font-bold text-blue-600">{result.metrics.r2.toFixed(3)}</p>
                  </div>
                )}
                {result.metrics.rmse !== undefined && (
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-xs text-slate-400 font-bold uppercase">RMSE (均方根误差)</p>
                    <p className="text-2xl font-bold text-blue-600">{result.metrics.rmse.toFixed(3)}</p>
                  </div>
                )}
                {result.metrics.cv_mean !== undefined && (
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <p className="text-xs text-blue-400 font-bold uppercase flex items-center gap-1">
                      <ShieldCheck size={12} /> 5折交叉验证 (均值)
                    </p>
                    <p className="text-2xl font-bold text-blue-700">{result.metrics.cv_mean.toFixed(3)}</p>
                  </div>
                )}
                {result.metrics.cv_std !== undefined && (
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <p className="text-xs text-slate-400 font-bold uppercase">CV 标准差</p>
                    <p className="text-2xl font-bold text-slate-600">±{result.metrics.cv_std.toFixed(3)}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <BarChart3 size={20} className="text-blue-500" />
                全局特征重要性 (基于 SHAP)
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={result.featureImportance} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                      {result.featureImportance.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={`hsl(217, 91%, ${60 - index * 8}%)`} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BrainCircuit size={20} className="text-purple-500" />
              催化机理深度解读
            </h3>
            <div className="prose prose-sm text-slate-600 max-h-[500px] overflow-y-auto">
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100 text-purple-900 mb-4 flex gap-2">
                <Info size={16} className="shrink-0 mt-1" />
                <p className="text-xs">
                  AI 基于实验数据关联催化理论进行自动化分析。
                </p>
              </div>
              <div className="whitespace-pre-wrap leading-relaxed">
                {result.explanation}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};