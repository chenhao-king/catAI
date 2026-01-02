
import { GoogleGenAI, Type } from "@google/genai";
import { ModelResult, TaskType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// 模拟数据预处理深度对比
export const getPreprocessingAnalysis = async (method: string, dataSummary: string) => {
  const prompt = `分析催化数据集并使用 ${method} 方法处理。数据摘要: ${dataSummary}。
  请返回处理前后的统计指标对比（均值、标准差、偏度、缺失率）。
  以JSON格式返回统计数据 and 专业清洗建议。`;
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return JSON.parse(response.text);
};

// 模拟高级相关性分析（符合用户上传的热图风格）
export const getCorrelationAnalysis = async (dataSchema: string) => {
  const prompt = `基于催化数据集架构 ${dataSchema}，生成Pearson相关性矩阵模拟数据。
  需要包含：Temerature, VHCl/VC2H2, GHSV, WCatal, S.A., P.V., re_Quaternary N, Acetylene Conversion等特征。
  识别“强特征-弱特征”交互，并解释物理意义。返回JSON。`;
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return JSON.parse(response.text);
};

// 智能建模：支持大规模模型对比
export const getIntelligentModeling = async (models: string[], dataSchema: string, cvType: string): Promise<ModelResult[]> => {
  const prompt = `针对催化数据集 ${dataSchema}，模拟训练以下所有勾选模型: ${models.join(', ')}。
  验证方法: ${cvType}。
  为每个模型提供精确的 R2, MSE, RMSE, MAE 指标。
  对于 R2 指标，请模拟真实科研场景（范围-0.1 到 0.6 之间）。
  返回JSON数组，必须包含模型名称、指标、特征重要性及中文机理分析。`;
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: { 
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            modelName: { type: Type.STRING },
            metrics: {
              type: Type.OBJECT,
              properties: {
                r2: { type: Type.NUMBER },
                mse: { type: Type.NUMBER },
                rmse: { type: Type.NUMBER },
                mae: { type: Type.NUMBER }
              }
            },
            featureImportance: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { name: { type: Type.STRING }, value: { type: Type.NUMBER } }
              }
            },
            explanation: { type: Type.STRING },
            supportsShap: { type: Type.BOOLEAN }
          }
        }
      }
    }
  });
  return JSON.parse(response.text);
};

// SHAP与PDP高级解析
export const getShapExplainer = async (modelName: string) => {
  const prompt = `为催化模型 ${modelName} 生成深度解析数据。
  1. SHAP Beehive (蜂群图) 数据点。
  2. SHAP Dependency (依赖图) 针对 re_Quaternary N 的数据。
  3. PDP (部分依赖图) 针对前6个核心特征的数据曲线。
  如果模型不支持SHAP（如某些线性降维模型），请在JSON中标记。
  解释趋势如何符合催化反应动力学。返回JSON。`;
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return JSON.parse(response.text);
};

// 全局优化与可视化建议
export const getGlobalOptimization = async (method: string, targets: string) => {
  const prompt = `使用 ${method} 算法（如蜣螂算法）针对目标 ${targets} 进行全局搜索。
  生成：1. 适应度收敛曲线 2. 参数空间搜索分布点 3. 最终最优配方。
  必须用中文详细解释算法在催化配方搜索中的搜索行为特征。返回JSON。`;
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return JSON.parse(response.text);
};

// 催化剂配方智能优化推荐 (Fix: Export missing member for OptimizationPanel)
export const getOptimizationRecommendation = async (currentStatus: string, objective: string, constraints: string) => {
  const prompt = `基于当前实验状态: ${currentStatus}
  优化目标: ${objective}
  约束条件: ${constraints}
  请利用贝叶斯优化策略，推荐下一组最具潜力的实验参数。
  请用中文详细回答，包含推荐的配方参数及其背后的催化化学原理。`;
  
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt
  });
  return response.text;
};
