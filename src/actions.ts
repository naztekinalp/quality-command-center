export interface NextAction {
  priority: 'P0' | 'P1' | 'P2';
  title: string;
  owner?: string;
}

export function suggestActions(score: number, highRisks: number): NextAction[] {
  const actions: NextAction[] = [];
  if (score < 75) actions.push({ priority: 'P0', title: 'Raise quality score above threshold' });
  if (highRisks > 0) actions.push({ priority: 'P0', title: `Mitigate ${highRisks} high risk(s)` });
  return actions;
}
