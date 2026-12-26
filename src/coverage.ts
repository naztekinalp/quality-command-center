export interface ModuleCoverage {
  name: string;
  coverage: number;
  risk: 'High' | 'Medium' | 'Low';
}

export function weakModules(modules: ModuleCoverage[]): ModuleCoverage[] {
  return modules.filter(m => m.coverage < 75 || m.risk === 'High');
}
