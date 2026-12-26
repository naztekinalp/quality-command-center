// Example Quality Score Engine

function calculateQualityScore(signals) {
  let score = 100;

  // Critical bugs heavily penalize
  if (signals.criticalBugs > 0) {
    score -= signals.criticalBugs * 25;
  }

  // Coverage penalty
  if (signals.coverage < 80) {
    score -= (80 - signals.coverage) * 0.5;
  }

  // Open risks
  score -= signals.openHighRisks * 8;

  // Checklist bonus
  if (signals.checklistComplete) {
    score += 5;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

function getReleaseDecision(score, criticalBugs) {
  if (criticalBugs > 0) return 'NO-GO';
  if (score >= 85) return 'GO';
  if (score >= 70) return 'CONDITIONAL GO';
  return 'NO-GO';
}

module.exports = { calculateQualityScore, getReleaseDecision };
