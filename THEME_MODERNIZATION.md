# Theme Modernization Plan

## Overview
Converting HauntHub from Halloween horror theme to a clean, professional cybersecurity training platform.

## Changes Required

### 1. Color Scheme
**Old (Halloween):**
- Primary: #8B5CF6 (Purple)
- Accent: #F97316 (Orange)
- Glow: #10B981 (Green)
- Dark: #1F2937

**New (Professional):**
- Primary: #3B82F6 (Blue)
- Secondary: #6366F1 (Indigo)
- Accent: #10B981 (Green - keep for success)
- Background: #F9FAFB (Light gray)
- Dark: #1F2937 (Keep for dark mode)

### 2. Remove Effects
- ❌ 3D glow effects (drop-shadow, text-shadow)
- ❌ Spooky particles
- ❌ Horror animations (shaking, glitching)
- ❌ Blood drips
- ❌ Fog effects
- ❌ Creepy text effects
- ❌ Skull/ghost icons (replace with professional icons)

### 3. UI Components to Update
- [ ] Home page - Remove horror elements
- [ ] Mansion page - Simplify or replace 3D mansion
- [ ] Rooms page - Clean card design
- [ ] Leaderboard - Professional styling
- [ ] Settings panel - Already clean
- [ ] User profile card - Remove glow effects
- [ ] All room pages - Clean layouts

### 4. Typography
- Remove "blood-text", "creepy-text" classes
- Use clean, readable fonts
- Professional headings

### 5. Animations
- Keep smooth transitions
- Remove horror-specific animations
- Use subtle, professional animations

## Implementation Steps
1. Update index.css with new theme
2. Update tailwind.config.js
3. Update Home page
4. Update Mansion page (or replace with dashboard)
5. Update Rooms page
6. Update all components
7. Remove SpookyParticles usage
8. Remove AmbientSounds usage
9. Update icons from skulls/ghosts to professional icons

## Timeline
- Phase 1: Core CSS and colors (30 min)
- Phase 2: Main pages (45 min)
- Phase 3: Components (45 min)
- Phase 4: Testing and polish (30 min)

Total: ~2.5 hours
