export interface QualitySignals {
  coverage: number;
  openCritical: number;
  openHigh: number;
  openMedium?: number;
  flakyTests: number;
  checklistComplete: boolean;
  automationCoverage?: number;
}

export function calculateQualityScore(signals: QualitySignals): number {
  let score = 100;

  // Critical bugs are hard blockers
  if (signals.openCritical > 0) return 0;

  // High severity bugs
  score -= signals.openHigh * 8;

  // Medium severity
  if (signals.openMedium) {
    score -= signals.openMedium * 3;
  }

  // Coverage gap
  if (signals.coverage < 85) {
    score -= Math.round((85 - signals.coverage) * 0.7);
  }

  // Flaky tests
  score -= signals.flakyTests * 3;

  // Checklist
  if (!signals.checklistComplete) score -= 10;

  // Automation coverage bonus
  if (signals.automationCoverage && signals.automationCoverage > 60) {
    score += Math.round((signals.automationCoverage - 60) * 0.1);
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getHealthStatus(score: number): 'healthy' | 'watch' | 'critical' {
  if (score >= 85) return 'healthy';
  if (score >= 70) return 'watch';
  return 'critical';
}
