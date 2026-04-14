## Plan: Accessibility Font Slider

Add a global, persistent font-size slider to improve readability while keeping changes minimal and localized to existing theme infrastructure. Reuse the current ThemeContext localStorage pattern, place the control in the top navigation near the theme toggle, and apply scaling globally through a CSS variable so existing Tailwind utility classes continue to work without large refactors.

**Steps**
1. Phase 1 - Extend global theme state
2. Update [frontend/src/context/themeContextUtils.tsx](frontend/src/context/themeContextUtils.tsx) ThemeContextType to include fontScale (number) and setFontScale (setter function), preserving existing darkMode and toggleTheme contract.
3. Update [frontend/src/context/ThemeContext.tsx](frontend/src/context/ThemeContext.tsx) ThemeProvider to initialize fontScale from localStorage (default 100), clamp to approved range 80-150, and persist updates using a dedicated storage key (for example, fontScale).
4. Add a side effect in [frontend/src/context/ThemeContext.tsx](frontend/src/context/ThemeContext.tsx) that writes the selected scale to document.documentElement style via a CSS custom property so all app text can respond without touching each component. Depends on step 2.
5. Phase 2 - Apply global typography scaling
6. Add CSS custom property defaults in [frontend/src/index.css](frontend/src/index.css) for global font scaling and apply the scale at root/body level (for example, body font-size derived from scale variable). Depends on step 4.
7. Validate that current dark/light class toggling behavior in [frontend/src/context/ThemeContext.tsx](frontend/src/context/ThemeContext.tsx) remains unchanged and independent from font scaling. Parallel with step 6.
8. Phase 3 - Add slider UI in navigation
9. Update [frontend/src/components/Navigation.tsx](frontend/src/components/Navigation.tsx) to consume fontScale and setFontScale from useTheme and add a range input in the right-side controls near the existing theme toggle.
10. Ensure slider accessibility attributes are present (visible label or aria-label, aria-valuemin, aria-valuemax, aria-valuenow) and show current percentage text for clarity. Depends on step 9.
11. Keep navigation diff minimal: no layout overhaul, only small responsive adjustments so controls still fit on mobile and desktop. Depends on step 9.
12. Phase 4 - Verification
13. Run frontend build to ensure type and bundling safety (workspace task Build Frontend or npm script in frontend workspace).
14. Perform manual checks in browser: default 100%, slider changes font size globally, persistence after reload, dark mode toggle still works, and navigation remains usable at small viewport widths.
15. Optional follow-up test coverage: add a focused frontend test for ThemeContext persistence behavior if test harness expansion is desired; otherwise record as a testing gap. Parallel after step 14.

**Relevant files**
- [frontend/src/context/themeContextUtils.tsx](frontend/src/context/themeContextUtils.tsx) - extend ThemeContextType used by ThemeProvider and useTheme consumers.
- [frontend/src/context/ThemeContext.tsx](frontend/src/context/ThemeContext.tsx) - add font-scale state, persistence, and root CSS variable synchronization.
- [frontend/src/components/Navigation.tsx](frontend/src/components/Navigation.tsx) - introduce slider control near existing theme toggle and wire to context setter.
- [frontend/src/index.css](frontend/src/index.css) - define and apply font-scale CSS variable globally.
- [frontend/src/App.tsx](frontend/src/App.tsx) - reference only for verification that provider structure already supports global state (no planned change).

**Verification**
1. Build frontend successfully with no TypeScript or lint regressions in touched files.
2. In app runtime, confirm slider range is exactly 80 to 150 and defaults to 100.
3. Confirm changing slider updates text size across navigation and routed pages (Home, Products, About).
4. Reload page and confirm font scale persists from localStorage.
5. Confirm dark/light toggle behavior remains unchanged after slider adjustments.
6. Check mobile-width layout to ensure slider does not break navigation usability.

**Decisions**
- Approved range: 80% to 150%.
- Approved placement: top navigation near existing theme toggle.
- Included scope: frontend-only accessibility enhancement with persistent global scale.
- Excluded scope: dedicated settings page, broad typography redesign, backend/API changes, large refactors, and unrelated styling cleanup.

**Further Considerations**
1. Persistence key naming recommendation: keep a dedicated fontScale key separate from theme for simpler backward compatibility.
2. If stronger accessibility is desired later, add quick-reset button to 100% as a follow-up enhancement without changing core architecture.