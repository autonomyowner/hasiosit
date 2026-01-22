# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Hasio Web is a React + Vite landing page for the Hasio mobile app - an AI-powered travel guide for Al-Ahsa Oasis (UNESCO World Heritage Site). The site features bilingual support (English/Arabic with RTL), Framer Motion animations, and integrates with the same Convex backend as the React Native mobile app.

**Design Aesthetic:** "Desert Oasis Luxury" - Refined maximalism inspired by Saudi Arabian culture with warm sands, deep teals, golden accents, and terracotta tones.

## Development Commands

```bash
# Development
npm run dev              # Start Vite dev server (http://localhost:5173)

# Build
npm run build            # TypeScript compile + Vite production build → dist/

# Preview
npm run preview          # Preview production build locally

# Linting
npm run lint             # ESLint check
```

## Environment Variables

Required in `.env.local`:

```bash
VITE_CONVEX_URL=https://accurate-herring-114.convex.cloud  # Shared backend with mobile app
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...                     # Optional for web auth
```

## Architecture

### Routing & SPA Configuration

Uses **React Router v7** with client-side routing. Critical configuration in `vercel.json`:

```json
{
  "redirects": [
    { "source": "/privacy-policy.html", "destination": "/privacy-policy", "permanent": true }
  ],
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

- **Rewrites:** All routes serve `index.html` for client-side routing
- **Redirects:** `/privacy-policy.html` → `/privacy-policy` for Google Play Store compliance

### State Management & i18n

**Language Context** (`src/lib/LanguageContext.tsx`):
- Provides `language`, `setLanguage`, `t` (translations), `isRTL`
- Persists to localStorage as `hasio-language`
- Automatically sets `document.documentElement.dir` and `lang`

**Translations** (`src/lib/translations.ts`):
- Centralized EN/AR translations in typed object
- RTL layout automatically applied when `language === "ar"`
- Font families switch to Amiri/Cairo for Arabic

### Backend Integration

**Convex Client** (`src/lib/convex.ts`):
- Shared Convex backend with React Native mobile app
- Uses `ConvexReactClient` with `VITE_CONVEX_URL`
- Ready for real-time queries (currently showing static content with "Coming Soon")

**Clerk Auth** (optional):
- Configured via `@clerk/clerk-react`
- `VITE_CLERK_PUBLISHABLE_KEY` for optional web authentication
- Not currently implemented in UI

### Component Architecture

**Page Components** (`src/pages/`):
- `Home.tsx` - Composite of Hero + Features + AboutAlahsa
- `Explore.tsx` - Category cards (shows "Coming Soon")
- `About.tsx` - Timeline, attractions, heritage info
- `PrivacyPolicy.tsx` - Full privacy policy (Google Play requirement)

**Layout Components** (`src/components/`):
- `Navigation.tsx` - Sticky nav with mobile menu, language switcher
- `Footer.tsx` - Links and branding
- `Hero.tsx` - Landing section with phone mockup, animated orbs
- `Features.tsx` - 4 feature cards with hover animations
- `AboutAlahsa.tsx` - Heritage highlights + gallery preview

**Routing Structure:**
```
App.tsx
  ├─ Navigation (always visible)
  ├─ Routes
  │   ├─ / → Home
  │   ├─ /explore → Explore
  │   ├─ /about → About
  │   ├─ /privacy-policy → PrivacyPolicy
  │   └─ /terms → PrivacyPolicy (reused)
  └─ Footer (always visible)
```

## Design System

### Tailwind Theme (`tailwind.config.js`)

**Custom Colors:**
- `primary.*` - Teal (#0D7A5F) - 50 to 900 scale
- `sand.*` - Warm sand (#FAF7F2) - 50 to 900 scale
- `gold.*` - Golden accent (#D4AF37) - 50 to 900 scale
- `terracotta.*` - Terracotta (#E07856) - 50 to 900 scale

**Typography:**
- `font-display` - Playfair Display, Amiri (headings)
- `font-heading` - Crimson Pro, Amiri (subheadings)
- `font-body` - Plus Jakarta Sans, Cairo (body text)
- `font-arabic` - Amiri, Cairo (Arabic content)

**Custom Utility Classes** (`src/index.css`):
```css
.btn-primary         /* Primary button with hover effects */
.btn-secondary       /* Secondary button with border */
.section-title       /* Large section headings */
.section-subtitle    /* Section descriptions */
.gradient-text       /* Primary → terracotta gradient text */
.card-hover         /* Lift on hover */
```

**Animations:**
- `animate-fade-in-up` - Fade in from bottom
- `animate-float` - Floating 3s infinite
- `animate-shimmer` - Shimmer effect 2s linear

**Background Patterns:**
- `bg-geometric-pattern` - Subtle Islamic geometric pattern
- `bg-sand-texture` - Noise texture overlay

### Framer Motion Usage

All page sections use `motion.div` with:
- `initial={{ opacity: 0, y: 30 }}` - Start state
- `whileInView={{ opacity: 1, y: 0 }}` - Animate on scroll
- `viewport={{ once: true }}` - Trigger once
- Staggered delays: `delay: index * 0.1` for lists

## Critical Requirements

### Google Play Store Compliance

**Privacy Policy URL:**
- Must be accessible at **both**:
  - `https://hasio.xyz/privacy-policy` (primary)
  - `https://hasio.xyz/privacy-policy.html` (required for Play Store)
- Redirect configured in `vercel.json`
- Content in `src/pages/PrivacyPolicy.tsx`

**Third-Party Services Disclosed:**
- Clerk (authentication)
- Convex (database)
- Groq (AI processing)
- ElevenLabs (text-to-speech)

### Deployment Configuration

**Vercel (Primary):**
1. Framework preset: **Vite** (auto-detected)
2. Build command: `npm run build`
3. Output directory: `dist`
4. Environment variables required in dashboard

**DNS Setup for hasio.xyz:**
```
Type: A, Name: @, Value: 76.76.21.21
Type: CNAME, Name: www, Value: cname.vercel-dns.com
```

**Automatic Deployments:**
- Pushes to `main` branch trigger Vercel builds
- Build time: ~2 minutes
- TypeScript errors will fail builds

## Common Development Patterns

### Adding a New Page

1. Create component in `src/pages/NewPage.tsx`
2. Add route in `src/App.tsx`:
   ```tsx
   <Route path="/new-page" element={<NewPage />} />
   ```
3. Add navigation link in `src/components/Navigation.tsx`
4. Add translations to `src/lib/translations.ts` (EN + AR)

### Adding Translations

In `src/lib/translations.ts`:
```typescript
export const translations: Record<Language, Translations> = {
  en: { newKey: "English text" },
  ar: { newKey: "النص العربي" }
};
```

In `src/types/index.ts`, add to `Translations` interface:
```typescript
export interface Translations {
  newKey: string;
}
```

Usage in components:
```tsx
const { t, isRTL } = useLanguage();
<div className={isRTL ? "text-right" : "text-left"}>{t.newKey}</div>
```

### RTL Layout Considerations

- Use `isRTL` from `useLanguage()` for conditional styling
- Tailwind RTL utilities work automatically when `dir="rtl"`
- Font families auto-switch to Arabic fonts
- Test both languages before committing

## TypeScript Configuration

**Strict Mode Enabled:**
- Unused variables will cause build failures
- Always destructure only needed values from `useLanguage()`
- Example: Use `const { t } = useLanguage()` not `const { t, isRTL } = useLanguage()` if `isRTL` is unused

## Relationship to Mobile App

This web app complements the React Native mobile app (`hasio` repository):
- **Shared Convex Backend:** Same `VITE_CONVEX_URL` / `EXPO_PUBLIC_CONVEX_URL`
- **Real-time Sync:** Changes in mobile app reflect here (when Convex queries implemented)
- **Consistent Branding:** Same colors, fonts (adapted for web), design language
- **Privacy Policy:** Web hosts the canonical privacy policy required for Play Store

Current state: Web shows static content with "Coming Soon" for explore features. Convex queries can be added to display real lodgings/foods/events data.
