# Gramvia — Phase 2 Design System & Branding

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 2 — Premium UI/UX Design System and Branding

## Design Direction

| Token | Light Theme | Dark Theme | High-Contrast Theme |
|---|---|---|---|
| Primary (Deep Green) | `#14532D` | `#34D399` | `#0A3D1F` |
| Secondary (Navy Blue) | `#1E3A5F` | `#60A5FA` | `#0B2545` |
| Background | `#FAF8F3` (Warm White) | `#0F1419` | `#FFFFFF` |
| Surface | `#F2EFE8` (Light Neutral) | `#171F27` | `#F4F4F4` |
| Success | `#15803D` | `#4ADE80` | `#0A4D1E` |
| Warning | `#B45309` | `#FBBF24` | `#7A3E00` |
| Error | `#B91C1C` | `#F87171` | `#8B0000` |
| Info | `#1D4ED8` | `#60A5FA` | `#002B80` |

## Accessibility & Responsive Features

- **3 Themes:** Light, Dark, and High-Contrast (2px borders, pure white/black contrast, shadows disabled).
- **Adjustable Text Size:** `small` (90%), `medium` (100%), `large` (115%), `extraLarge` (130%).
- **Responsive Layout Hook:** `src/hooks/useResponsive.ts` adapts padding, grid columns, and tablet max width using `useWindowDimensions()`.
- **Touch Targets & Icons:** Minimum 44px touch targets with accessible labels/roles and `@expo/vector-icons` (`Ionicons`).

## Reusable Components (`src/components/`)

1. `AppText` — scaled typography variants and semantic colors
2. `AppButton` — primary, secondary, outline, ghost, danger, loading, disabled, icon support
3. `AppCard` — elevated, outlined, filled rounded cards with subtle shadows
4. `AppInput` — labeled field with helper/error alerts, icons, and focus ring
5. `AppHeader` — title, subtitle, back button, leading logo slot, right action
6. `BottomNavigation` — accessible tab bar with active pill and badge counts
7. `SectionHeader` — section heading, subtitle, optional action link
8. `StatusBadge` — success, warning, error, info, official, guidance, neutral pills
9. `InfoCallout` — callout with optional official source and last-verified date
10. `LoadingScreen` — accessible full-screen or inline loading indicator
11. `EmptyState` — icon, title, explanation, optional CTA
12. `ErrorState` — alert icon, error message, optional retry button
13. `GramviaLogo` — civic emblem asset wrapper

## Branding Assets (`src/assets/`)

- `icon.png` — 1024×1024 app icon (deep forest green, village roof, open book, rising sun, twin leaves)
- `adaptive-icon.png` — 1024×1024 Android adaptive icon foreground
- `splash.png` — portrait deep green splash screen with horizon linework
- `gramvia-logo.png` — 512×512 centered square logo emblem on warm white

Configured in `app.json` (including `expo-splash-screen` plugin) and wired in `src/app/_layout.tsx`.
