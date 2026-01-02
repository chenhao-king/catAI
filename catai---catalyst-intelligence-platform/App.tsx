
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Database, 
  BrainCircuit, 
  Sparkles, 
  Settings,
  FlaskConical,
  Beaker,
  Github,
  Microscope,
  Cpu,
  Zap,
  Target
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { DataPreprocessing } from './components/DataPreprocessing';
import { CorrelationAnalysis } from './components/CorrelationAnalysis';
import { ModelTraining } from './components/ModelTraining';
import { HyperparameterTuning } from './components/HyperparameterTuning';
import { Interpretability } from './components/Interpretability';
import { GlobalOptimizerView } from './components/GlobalOptimizer';

enum View {
  DASHBOARD = 'DASHBOARD',
  DATA = 'DATA',
  CORRELATION = 'CORRELATION',
  MODELING = 'MODELING',
  TUNING = 'TUNING',
  INTERPRET = 'INTERPRET',
  OPTIMIZATION = 'OPTIMIZATION'
}

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);

  const renderContent = () => {
    switch (activeView) {
      case View.DASHBOARD: return <Dashboard />;
      case View.DATA: return <DataPreprocessing />;
      case View.CORRELATION: return <CorrelationAnalysis />;
      case View.MODELING: return <ModelTraining />;
      case View.TUNING: return <HyperparameterTuning />;
      case View.INTERPRET: return <Interpretability />;
      case View.OPTIMIZATION: return <GlobalOptimizerView />;
      default: return <Dashboard />;
    }
  };

  const navItems = [
    { id: View.DASHBOARD, label: '概览仪表盘', icon: LayoutDashboard },
    { id: View.DATA, label: '数据上传与处理', icon: Database },
    { id: View.CORRELATION, label: '特征相关性分析', icon: Zap },
    { id: View.MODELING, label: '模型选择与训练', icon: Cpu },
    { id: View.TUNING, label: '超参数调优', icon: Sparkles },
    { id: View.INTERPRET, label: 'SHAP机理分析', icon: Microscope },
    { id: View.OPTIMIZATION, label: '全局优化推荐', icon: Target },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white">
            <Beaker size={20} />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">CatAI 智能平台</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold transition text-left ${
                activeView === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Core Active</span>
            </div>
            <p className="text-[9px] text-slate-500 leading-relaxed font-mono">
              ENGINE: GEMINI-3-PRO <br/>
              DOMAIN: CATALYSIS
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-slate-800">
              {navItems.find(i => i.id === activeView)?.label}
            </h2>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-2 text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded border border-blue-100">
              <FlaskConical size={12} />
              <span>项目: 甲烷化催化剂稳定性深度研究</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition">
              <Github size={20} />
            </button>
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-xs shadow-md">
              JD
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-[#f8fafc]">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
