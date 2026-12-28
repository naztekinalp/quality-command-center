import { weakModules, ModuleCoverage } from './coverage';

describe('weakModules', () => {
  const modules: ModuleCoverage[] = [
    { name: 'Payments', coverage: 71, risk: 'High' },
    { name: 'Auth', coverage: 93, risk: 'Medium' },
    { name: 'Reporting', coverage: 62, risk: 'High' },
  ];

  it('flags modules with low coverage or high risk', () => {
    expect(weakModules(modules).map(m => m.name)).toEqual(['Payments', 'Reporting']);
  });

  it('flags high risk modules even when coverage looks healthy', () => {
    expect(weakModules([{ name: 'Checkout', coverage: 92, risk: 'High' }])).toHaveLength(1);
  });

  it('treats 75% coverage as the threshold, not a gap', () => {
    expect(weakModules([{ name: 'Search', coverage: 75, risk: 'Low' }])).toEqual([]);
    expect(weakModules([{ name: 'Search', coverage: 74, risk: 'Low' }])).toHaveLength(1);
  });

  it('returns an empty list when there is nothing to report', () => {
    expect(weakModules([])).toEqual([]);
  });
});
