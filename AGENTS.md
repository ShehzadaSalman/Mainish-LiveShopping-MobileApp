# Project Instructions

These instructions are derived from the DB Solutions Independent Contractor Agreement dated March 15, 2026 for the Mainish Project. They apply to all code and mobile app development work in this repository.

## Scope
- Build production-ready frontend screens for the Mainish Project.
- Use the technology stack designated by the Client for each batch of work.
- For mobile work in this repo, use React Native.
- Treat each screen as deliverable work that must satisfy the quality standards below before it is considered complete.

## Core Delivery Rule
- Do not treat a screen as done until it meets the requested requirements exactly and compiles and runs cleanly in the Client environment.
- Revisions are required until the screen fully complies with the agreed standards.

## Mobile Requirements
- Use React Native with functional components and Hooks.
- Use TypeScript throughout. Define explicit interfaces and types. Do not use `any`.
- Use `StyleSheet` for styling. Do not pass inline style objects directly to components except for narrowly scoped dynamic values that cannot reasonably live in `StyleSheet`.
- Layouts must use React Native Flexbox and relative sizing where appropriate.
- Do not hardcode large pixel-based layouts. Fixed dimensions are only acceptable when explicitly required, such as icon sizes or exact design elements.
- Screens must handle safe areas correctly.
- Screens must work across small phones, standard phones, large phones, and tablets when specified.
- Support both portrait and landscape unless the Client explicitly marks a screen as portrait-only.
- Ensure platform behavior is correct on both iOS and Android, including status bar behavior, keyboard handling, and navigation interactions.

## Asset Rules
- Use SVG for all icons and vector UI graphics.
- For React Native, implement SVG assets with `react-native-svg` or the repo’s approved SVG pipeline.
- Do not use raster images for icons or vector UI graphics.
- Keep photographic and marketing images optimized and small.
- Do not introduce oversized assets without explicit approval.

## Code Quality
- Prefer modular, reusable components. Extract repeated patterns into shared components.
- Use meaningful PascalCase component names, and keep filenames aligned with component names.
- Follow a clean React Native project structure such as `screens/`, `components/`, `assets/`, `navigation/`, and `utils/`.
- Remove unused imports, dependencies, and dead code.
- Do not leave `console.log`, commented-out code, `TODO` comments, or debugging artifacts in deliverable code.
- Keep code formatted consistently and compatible with project linting and formatting rules.

## Strings and Content
- Do not hardcode user-facing strings in component bodies when a constants or localization layer is available.
- Prefer externalized strings so the code remains ready for i18n.

## Accessibility
- Make interactive elements accessible and operable.
- Provide correct accessibility roles, labels, and states for controls.
- Preserve logical heading and content structure where applicable.
- Ensure text and controls remain legible and usable across supported screen sizes.

## Performance
- Avoid unnecessary re-renders.
- Use memoization tools such as `React.memo`, `useMemo`, and `useCallback` only where they materially improve behavior or match project patterns.
- Import only what is needed from libraries.
- Avoid adding unnecessary dependencies.

## Animations
- Implement required animations and transitions completely.
- Prefer platform-appropriate animation APIs for UI transitions.
- Respect reduced-motion preferences whenever the platform and component pattern support it.

## Verification
- Before closing work, verify the affected screen compiles without errors.
- Check the screen visually for spacing, typography, color, iconography, and state coverage.
- Validate iOS and Android behavior for any platform-sensitive UI.

## Ownership and Confidentiality
- Treat all code, assets, and designs in this repo as Client-owned deliverables.
- Do not reuse, publish, open-source, or repurpose this work outside the project without explicit written approval from the Client.
- Do not add portfolio-oriented branding, signatures, or attribution in the codebase.

## Working Norms For AI Agents
- Keep changes tightly scoped to the requested screen or feature.
- Preserve user changes already present in the worktree unless explicitly asked to modify them.
- Prefer existing project patterns and shared components over inventing new abstractions.
- When a requirement is ambiguous, choose the interpretation that most closely matches the contract standards and the established project patterns.
- If a screen does not yet meet the required quality bar, continue iterating instead of stopping at a partial implementation.
