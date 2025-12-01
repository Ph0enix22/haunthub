# 🏗️ HauntHub Architecture Manifest

## Project Structure

```
src/
├── store/                      # Zustand State Management
│   ├── gameStore.ts           # Central game state (soul points, inventory, progress)
│   └── roomConfig.ts          # Room metadata and unlock logic
│
├── types/                      # TypeScript Definitions
│   └── challenges.ts          # All challenge type interfaces
│
├── hooks/                      # Custom React Hooks
│   └── useChallenge.ts        # Challenge loading, submission, hints
│
├── services/                   # API Communication Layer
│   ├── api.ts                 # Existing API service
│   └── challengeService.ts    # Challenge-specific API calls
│
├── components/                 # React Components
│   ├── Dashboard/             # [TO CREATE] HUD, stats, inventory
│   ├── Mansion/               # [TO CREATE] 3D mansion navigation
│   ├── Challenges/            # [TO CREATE] Challenge-specific UIs
│   └── [existing components]  # Horror effects, jumpscares, etc.
│
├── pages/                      # Route Pages
│   └── [TO CREATE]            # Dashboard, Room, Challenge pages
│
└── utils/                      # Helper Functions
    └── [TO CREATE]            # Scoring, validation, formatting
```

## State Management Architecture

### Game Store (Zustand)
- **Location**: `src/store/gameStore.ts`
- **Purpose**: Single source of truth for all game state
- **Key Features**:
  - Persistent storage (localStorage)
  - Real-time progress tracking
  - Soul points & XP calculation
  - Room unlock logic
  - Inventory management
  - Session tracking

### Room Configuration
- **Location**: `src/store/roomConfig.ts`
- **Purpose**: Static metadata for all rooms
- **Includes**: Difficulty, unlock requirements, rewards, theming

## Data Flow

```
User Action → Component → Hook → Service → Backend API
                ↓
            Game Store (Zustand)
                ↓
            UI Updates (React)
```

## Key Design Decisions

### 1. Zustand over Redux
- Lightweight (~1KB)
- No boilerplate
- Perfect for 3D apps (minimal re-renders)
- Built-in persistence

### 2. Type-Safe Challenges
- Discriminated unions for challenge types
- Compile-time safety
- Easy to extend

### 3. Separation of Concerns
- **Logic**: Hooks + Store
- **Data**: Services + API
- **View**: Components (Lovable-ready)

### 4. Performance Optimizations
- Lazy loading for challenge data
- Memoized selectors
- Optimistic UI updates
- Background progress sync

## Security Implementation

### Authentication Flow
- JWT tokens in localStorage
- Automatic token refresh
- Protected routes via `ProtectedRoute` component

### Input Validation
- Zod schemas for all submissions
- Server-side validation
- XSS prevention

### API Security
- Rate limiting
- CORS configuration
- Helmet.js headers

## Phase Status

### Phase A: Frontend Architecture ✅ COMPLETE
- [x] Zustand game state management
- [x] Room configuration system
- [x] Challenge type definitions
- [x] Custom React hooks
- [x] Core UI components (logic layer)
- [x] API service layer (frontend)

### Phase B: Backend & AI ✅ COMPLETE
- [x] Python FastAPI AI service
- [x] Creative, context-aware prompts
- [x] OpenAI/Anthropic integration
- [x] Node.js challenge routes
- [x] Progress tracking system
- [x] Answer validation logic
- [x] Score calculation system

### Phase C: UI Enhancement (Next)
- [ ] Polish GameHUD in Lovable
- [ ] Enhance RoomNavigator with 3D effects
- [ ] Build remaining challenge UIs
- [ ] Create 3D mansion navigation
- [ ] Add atmospheric effects

### Phase D: Database Integration (Future)
- [ ] PostgreSQL schema
- [ ] Prisma ORM setup
- [ ] Data migrations
- [ ] Redis caching layer

## Tech Stack Confirmation

✅ React 18 + TypeScript
✅ Zustand (state management)
✅ Three.js + React Three Fiber (3D)
✅ Tailwind CSS + Framer Motion
✅ Axios (API calls)
✅ Zod (validation)
✅ Vite (build tool)

## Performance Targets

- Initial load: < 2s
- Challenge load: < 500ms
- API response: < 200ms
- 3D render: 60fps
- Lighthouse score: > 90
