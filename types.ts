
export interface MetricInput {
  key: string;
  label: string;
  placeholder?: string;
  defaultValue?: number;
}

export interface MetricDefinition {
  id: string;
  name: string;
  category: 'Growth' | 'Retention' | 'Revenue' | 'Funnel';
  definition: string;
  businessMeaning: string;
  pmRelevance: string;
  formula: string;
  inputs: MetricInput[];
  unit: '%' | 'ratio' | 'currency' | 'number';
  calculate: (inputs: Record<string, number>) => number;
  getThreshold: (value: number) => 'Poor' | 'Average' | 'Strong';
  interpretation: {
    meaning: string;
    stage: string;
    decision: string;
  };
  domainUsage: string;
  commonMistakes: string[];
}

export interface Framework {
  id: string;
  name: string;
  definition: string;
  purpose: string;
  whenToUse: string;
  whenNotToUse: string;
  includedMetrics: string[]; // Metric IDs
}

export interface Domain {
  id: string;
  name: string;
  description: string;
  northStar: string;
  acquisition: string[];
  engagement: string[];
  retention: string[];
  revenue: string[];
}

export interface UseCase {
  id: string;
  name: string;
  problem: string;
  metrics: string[];
  why: string;
  action: string;
}
