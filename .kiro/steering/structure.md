---
inclusion: always
---

# Project Structure

## Expected Organization

```
src/
├── components/        # React components with Halloween theming
├── security/          # Security-related modules and utilities
├── api/              # API endpoints and routes
├── models/           # Data models and schemas
├── services/         # Business logic and external service integrations
├── utils/            # Helper functions and utilities
└── assets/           # Static assets (images, fonts, etc.)
```

## Key Conventions

- TypeScript is used throughout the project
- Security modules in `src/security/**/*.ts` follow strict authentication and validation standards
- React components in `src/components/**/*.tsx` adhere to the Halloween Design System
- All code should follow OWASP security best practices
