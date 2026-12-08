# KNOWNISSUES

| ID | Issue | Impact | Workaround | Status |
|---|---|---|---|---|
| K-001 | DeepSeek, OpenAI and Manus API credentials are not configured | worker, QA and dispatch stages still run by hand | Owner supplies keys | open |
| K-004 | Cloudflare token exists but the account holds no zone, so Workers Routes and custom domains cannot be set from the API | preview deploy works, routing does not | Owner adds a domain, or sets routes in the dashboard | open |
| K-005 | DeepSeek sign-in is protected by hCaptcha and needs a paid balance | the worker stage cannot start | use Gemini until resolved | open |
| K-002 | Manus is used through a browser, no webhook or callback | the chain cannot continue by itself after a lane finishes | polling by agent | open |
| K-003 | 6 purple accent spots remain on the demo (selected pill #7c3aed, btn-super #6d28d9) | design is not fully on the teal system | open as a task | open |
