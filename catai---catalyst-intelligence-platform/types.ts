
export enum TaskType {
  REGRESSION = '回归',
  CLASSIFICATION = '分类'
}

export enum PreprocessingMethod {
  MEAN = '均值填充',
  MODE = '众数填充',
  KNN = 'KNN最近邻',
  DROP = '删除缺失值'
}

export enum TuningMethod {
  GRID_SEARCH = '网格搜索',
  GENETIC_ALGORITHM = '遗传算法',
  RANDOM_SEARCH = '随机搜索'
}

export enum GlobalOptimizer {
  BAYESIAN = '贝叶斯优化',
  DUNG_BEETLE = '蜣螂算法',
  PSO = '粒子群算法'
}

export interface ModelMetrics {
  r2: number;
  mse: number;
  rmse: number;
  mae: number;
  cv_scores?: number[];
  // Added cv_mean and cv_std to fix type errors in ModelStudio.tsx
  cv_mean?: number;
  cv_std?: number;
}

export interface ModelResult {
  modelName: string;
  metrics: ModelMetrics;
  featureImportance: Array<{ name: string; value: number }>;
  explanation: string;
  shapData?: any;
}