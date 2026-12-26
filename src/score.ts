export interface QualitySignals {
  coverage: number;
  openCritical: number;
  openHigh: number;
  flakyTests: number;
  checklistComplete: boolean;
}

export function calculateQualityScore(signals: QualitySignals): number {
  let score = 100;
  if (signals.openCritical > 0) return 0;
  score -= signals.openHigh * 8;
  score -= Math.max(0, 85 - signals.coverage) * 0.7;
  score -= signals.flakyTests * 3;
  if (!signals.checklistComplete) score -= 10;
  return Math.max(0, Math.min(100, Math.round(score)));
}
