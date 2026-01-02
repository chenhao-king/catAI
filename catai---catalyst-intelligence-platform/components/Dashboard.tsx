
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';
import { Database, FlaskConical, Cpu, Zap, Activity } from 'lucide-react';

const mockActivityData = [
  { name: '批次 1', conversion: 45, selectivity: 88 },
  { name: '批次 2', conversion: 52, selectivity: 85 },
  { name: '批次 3', conversion: 68, selectivity: 92 },
  { name: '批次 4', conversion: 75, selectivity: 94 },
  { name: '批次 5', conversion: 82, selectivity: 90 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '实验总数', value: '128', icon: FlaskConical, color: 'text-blue-600' },
          { label: '数据点', value: '4,520', icon: Database, color: 'text-emerald-600' },
          { label: '已训练模型', value: '12', icon: Cpu, color: 'text-purple-600' },
          { label: '优化迭代', value: '8', icon: Zap, color: 'text-orange-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`p-3 rounded-lg bg-slate-50 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Activity size={20} className="text-blue-500" />
            性能趋势 (转化率 vs 选择性)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockActivityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line name="转化率" type="monotone" dataKey="conversion" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
                <Line name="选择性" type="monotone" dataKey="selectivity" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Activity size={20} className="text-emerald-500" />
            批次转化率对比
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockActivityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar name="转化率 (%)" dataKey="conversion" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
