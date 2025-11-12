---
trigger: file_saved
pattern: src/**/*.{ts,tsx}
---

# Security Audit Hook

Automatically scan saved files for security vulnerabilities:

## Checks to Perform

1. **Hardcoded Secrets**
   - API keys, tokens, passwords in code
   - Add warning comment if found

2. **SQL Injection Vulnerabilities**
   - Raw SQL queries without parameterization
   - Suggest using prepared statements

3. **XSS Attack Vectors**
   - Unescaped user input in JSX
   - Direct innerHTML usage
   - Suggest sanitization

4. **Insecure Dependencies**
   - Check for known vulnerabilities
   - Suggest updates

5. **Authentication Issues**
   - Missing JWT validation
   - Weak password requirements
   - Insecure session handling

6. **OWASP Top 10**
   - Check against common vulnerabilities
   - Add inline comments with fixes

## Output Format
Add security warnings as comments:
```typescript
// 🚨 SECURITY WARNING: Potential XSS vulnerability
// Fix: Use DOMPurify.sanitize() before rendering user input
```
