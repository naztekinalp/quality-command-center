# Scoring Model

| Signal              | Weight | Notes                          |
|---------------------|--------|--------------------------------|
| Critical bugs       | 30%    | Any critical = major drop      |
| Coverage            | 25%    | Weighted by risk               |
| Open high risks     | 20%    |                                |
| Checklist completion| 15%    |                                |
| Recent stability    | 10%    | Flaky tests, recent failures   |

Thresholds:
- 85+ = Healthy
- 70-84 = Attention needed
- <70 = At risk
