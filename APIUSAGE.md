# APIUSAGE

Log of every API request the team makes. One row per request batch.

| Date (LAO) | Provider | Model | Task ID | Requests | In tokens | Out tokens | Est. cost | Billed | Status |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-03 | Gemini | gemini-3.5-flash-lite | baseline-check | 1 | ~10 | 1 | 0 (free tier) | 0 | ok |

Rules
- Log before the next task starts, not at the end of the day.
- Alert Owner before a quota, spending limit or rate limit is reached.
- No auto top-up, subscription upgrade or paid spend without Owner approval.
- Never write a key, token, cookie or password into this file.
