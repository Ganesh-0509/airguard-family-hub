# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in AirGuard Family Hub, please report it via private GitHub security advisories or by emailing the maintainer. We take security seriously and will investigate all reports promptly.

## Architecture Safeguards

1. **Credential Isolation**: Third-party API keys (such as Google Gemini API keys) are restricted to server-side Next.js route handlers. No API tokens are bundled into client-side code.
2. **Spatial Coordinate Quantization**: Geographic coordinates are truncated to 2 decimal places (~1.1 km precision) before caching or external queries to prevent precise physical location tracking.
3. **Input Sanitization & Injection Defense**: All user chat inputs undergo regex-based stripping of markup and prompt-injection keywords prior to LLM submission.
4. **Rate Limiting**: Sliding-window rate limiters prevent API flooding on both standard endpoints and AI inference routes.
5. **Zero PII Storage**: Family profiles are held in client state and transient memory; no identifiable health or personal data is persisted to permanent remote databases.
