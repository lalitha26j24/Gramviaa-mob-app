# Phase 21 — Accessibility and Performance

## Goal
Optimize Gramvia for low-end Android devices, TalkBack/VoiceOver screen readers, large text, high contrast, low-internet rural connections, and diverse screen sizes.

## Implemented Modules

1. **WCAG 2.1 Contrast & Low-End Performance (`src/utils/accessibility.ts`)**
   - `calculateRelativeLuminance(hexColor)` and `getContrastRatio(fg, bg)` compute live WCAG 2.1 ratios (1..21).
   - `meetsWcagAA(fg, bg, isLargeText)` checks 4.5:1 (normal text) and 3.0:1 (large text).
   - `getAccessibleTouchTarget(comfortableMode)` enforces 44dp standard / 48dp enhanced touch targets.
   - `getPerformanceProfile(lowEndMode)` scales list virtualization (`initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, `removeClippedSubviews`), animations, shadows, and thumbnail quality for low-memory Android devices.

2. **Low-Bandwidth Network Policy (`src/utils/networkPolicy.ts`)**
   - `getLowBandwidthPolicy(dataSaverEnabled)` prefers cached/offline content, disables background image prefetching, reduces retries, and tunes request timeouts on slow rural connections.
   - `fetchWithTimeout(url, options, timeoutMs, fetchFn)` prevents hung requests using `AbortController` with timer cleanup.

3. **Responsive Screen Classes (`src/hooks/useResponsive.ts`)**
   - Extended `ResponsiveMetrics` (backward-compatible) with `sizeClass` (`compact` | `phone` | `phablet` | `tablet` | `wide`) and adaptive `cardPadding`.

4. **Accessibility & Performance Center (`/accessibility`)**
   - `src/components/AccessibilityPerformancePanel.tsx`
   - `src/screens/AccessibilityPerformanceScreen.tsx`
   - `src/app/accessibility.tsx`
   - Provides interactive controls for High Contrast & live WCAG badges, Adjustable Large Text (90%–130%), TalkBack hints & touch targets, Low-End Android mode, Low-Internet Data Saver mode, and live responsive viewport metrics.
   - Persists toggles locally under `gramvia_a11y_perf_v1` in AsyncStorage.
   - Linked from both `HomeScreen` and `ProfileScreen`.

## Verification
- Automated tests in `__tests__/phase21AccessibilityPerformance.test.tsx` cover WCAG 2.1 contrast across all 3 palettes, low-end performance profiles, touch targets, Data Saver & `fetchWithTimeout`, responsive screen classes, and interactive screen controls.
