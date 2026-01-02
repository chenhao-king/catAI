
import React from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Plus } from 'lucide-react';

export const DataCenter: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
          <Upload size={32} />
        </div>
        <h3 className="text-xl font-semibold">上传实验数据</h3>
        <p className="text-slate-500 mt-2 max-w-sm">
          支持 CSV, Excel (XLSX) 或 JSON 格式。系统将自动进行单位转换、缺失值填充与异常值过滤。
        </p>
        <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
          浏览文件
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h4 className="font-semibold flex items-center gap-2">
              <FileText size={18} />
              近期数据集
            </h4>
          </div>
          <table className="w-100 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-4 py-3 font-medium text-slate-500">文件名</th>
                <th className="px-4 py-3 font-medium text-slate-500">样本量</th>
                <th className="px-4 py-3 font-medium text-slate-500">状态</th>
                <th className="px-4 py-3 font-medium text-slate-500">最后修改</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer">
                <td className="px-4 py-4 font-medium">Ni_Al2O3_加氢实验_V2.csv</td>
                <td className="px-4 py-4">124</td>
                <td className="px-4 py-4">
                  <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full text-xs font-semibold">
                    <CheckCircle2 size={12} /> 已验证
                  </span>
                </td>
                <td className="px-4 py-4 text-slate-500">2024-05-15</td>
              </tr>
              <tr className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer">
                <td className="px-4 py-4 font-medium">分子筛_SCR_批次A.xlsx</td>
                <td className="px-4 py-4">56</td>
                <td className="px-4 py-4">
                  <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full text-xs font-semibold">
                    <AlertCircle size={12} /> 数据不全
                  </span>
                </td>
                <td className="px-4 py-4 text-slate-500">2024-05-14</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <Plus size={18} className="text-blue-500" />
            特征工程
          </h4>
          <div className="space-y-4">
            {[
              '元素描述符 (电负性, 原子半径)',
              '化学计量比特征',
              '温度倒数刻度 (1/T)',
              '归一化制备条件'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg hover:bg-slate-50">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-blue-600" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
            <button className="w-full mt-2 py-2 border border-blue-100 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 transition">
              执行特征处理
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
