import { suggestActions } from './actions';

describe('suggestActions', () => {
  it('returns no actions when score is healthy and no high risks are open', () => {
    expect(suggestActions(88, 0)).toEqual([]);
  });

  it('asks to raise the score when it drops below 75', () => {
    expect(suggestActions(74, 0)).toEqual([
      { priority: 'P0', title: 'Raise quality score above threshold' },
    ]);
  });

  it('treats a score of exactly 75 as passing', () => {
    expect(suggestActions(75, 0)).toEqual([]);
  });

  it('includes the open high risk count in the mitigation action', () => {
    expect(suggestActions(90, 2)).toEqual([
      { priority: 'P0', title: 'Mitigate 2 high risk(s)' },
    ]);
  });

  it('lists the score action before the risk action when both apply', () => {
    const titles = suggestActions(60, 1).map(a => a.title);
    expect(titles).toEqual(['Raise quality score above threshold', 'Mitigate 1 high risk(s)']);
  });
});
