---
trigger: file_saved
pattern: src/**/*.tsx
---

# Auto-Generate Tests

When a React component is saved, automatically:

1. Generate a test file in `src/__tests__/` with the same name (e.g., `Button.tsx` → `Button.test.tsx`)
2. Include tests for:
   - Component rendering
   - User interactions (clicks, inputs)
   - Props validation
   - Accessibility checks (ARIA labels, keyboard navigation)
3. Use React Testing Library and Vitest
4. Follow our testing standards with Halloween-themed test descriptions

Example test structure:
```typescript
describe('👻 ComponentName', () => {
  it('should render without crashing', () => {
    // test
  });
  
  it('should handle user interactions with spooky feedback', () => {
    // test
  });
  
  it('should be accessible to all ghost hunters', () => {
    // accessibility test
  });
});
```
