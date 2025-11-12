---
trigger: file_saved
pattern: src/**/*.{ts,tsx}
---

# Documentation Update Hook

When code files are saved, automatically:

1. **Update JSDoc Comments**
   - Add/update function descriptions
   - Include parameter types and return values
   - Add Halloween-themed emojis (👻, 🎃, 🦇, 💀)

2. **Generate/Update README Sections**
   - Add new features to README.md
   - Update component documentation
   - Keep feature list current

3. **Update CHANGELOG.md**
   - Add entry for new features
   - Document breaking changes
   - Track bug fixes

## JSDoc Format
```typescript
/**
 * 👻 Generates a spooky phishing email for training
 * @param difficulty - The haunting level (1-5)
 * @param theme - Halloween theme to apply
 * @returns A bone-chilling phishing email
 */
```

## README Section Format
```markdown
### 🎃 Feature Name
Brief description of the feature with spooky flair.
```
