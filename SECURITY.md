# Security Policy

## Reporting a Vulnerability

Please **do not open a public issue** for security problems. Email
**aashish@marketdoctorsonline.com** with a description, reproduction steps, and impact.
You'll get an acknowledgement within a few days.

## Security posture

CodeSnap is safe by construction:

- **No backend, no database, no accounts** — it's a static site.
- **No data leaves your device** — syntax highlighting and PNG rendering run locally. The only
  network request is loading the UI web font.
- **No secrets** — there are no API keys or credentials anywhere in this repo.
- **XSS-safe rendering** — code is HTML-escaped by the highlighter before being inserted into
  the DOM; the export path clones DOM and inlines computed styles (no script execution).
- **No third-party runtime dependencies**, no `eval`, no remote code.
