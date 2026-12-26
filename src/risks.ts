export type RiskLevel = 'High' | 'Medium' | 'Low';

export interface Risk {
  id: string;
  title: string;
  level: RiskLevel;
  module: string;
  mitigated: boolean;
}

export function openHighRisks(risks: Risk[]): Risk[] {
  return risks.filter(r => r.level === 'High' && !r.mitigated);
}
