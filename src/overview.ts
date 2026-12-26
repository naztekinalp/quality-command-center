export interface Overview {
  qualityScore: number;
  openHighRisks: number;
  coverage: number;
  releaseStatus: string;
}

export function buildOverview(data: Overview): string {
  return `${data.releaseStatus} — Score ${data.qualityScore} | Coverage ${data.coverage}% | High risks ${data.openHighRisks}`;
}
