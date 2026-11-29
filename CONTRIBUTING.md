# Contributing to AirGuard Family Hub

Thank you for your interest in contributing to AirGuard Family Hub. We welcome contributions that improve safety, accuracy, and accessibility for families navigating urban smog.

## Development Setup

1. Clone repository and install dependencies:
   ```bash
   git clone https://github.com/Ganesh-0509/airguard-family-hub.git
   cd airguard-family-hub
   npm install
   ```

2. Configure environment:
   ```bash
   cp .env.example .env.local
   # Add your GEMINI_API_KEY
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## Quality Gates

Before submitting a pull request, ensure all gates pass:

```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Automated test suite
npm test
```

## Pull Request Guidelines

- Keep pull requests focused on a single feature or bugfix.
- Include unit tests for any new calculations or domain logic.
- Ensure all exported functions include clear TSDoc comments.
- Follow WCAG 2.2 AA accessibility principles for all UI changes.
