import { calculateQualityScore, getHealthStatus } from './score';

describe('calculateQualityScore', () => {
  it('returns 0 when critical bugs exist', () => {
    expect(calculateQualityScore({
      coverage: 95,
      openCritical: 1,
      openHigh: 0,
      flakyTests: 0,
      checklistComplete: true,
    })).toBe(0);
  });

  it('applies high bug penalty', () => {
    const score = calculateQualityScore({
      coverage: 90,
      openCritical: 0,
      openHigh: 3,
      flakyTests: 0,
      checklistComplete: true,
    });
    expect(score).toBeLessThan(80);
  });

  it('returns healthy status for high scores', () => {
    expect(getHealthStatus(90)).toBe('healthy');
    expect(getHealthStatus(75)).toBe('watch');
    expect(getHealthStatus(60)).toBe('critical');
  });
});
