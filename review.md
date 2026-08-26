Thanks for your submission.

‘Educave - University & College React Template’ isn’t quite ready for ThemeForest. Please resubmit after making the changes outlined by the reviewer below. 

Reason:

Here is the feedback from our review team:

- Client-side API key exposure in build configuration, leaking sensitive credentials to the browser and creating a critical security risk

- Manual state-based routing instead of a proper routing library, preventing URL-based navigation, browser history support, and deep linking

- Prefetching all lazy-loaded components on app mount, defeating code splitting and causing unnecessary bundle loading and performance degradation

- Missing loading states for lazy-loaded components, resulting in blank screens and poor UX during route or component loading

- Lack of route-level error boundaries, causing errors in one view to crash the entire application instead of being isolated

- Widespread use of any and unsafe type assertions, bypassing TypeScript guarantees and increasing runtime failure risk

- Use of array index as React keys, which can cause incorrect rendering and state bugs when list order changes

- Invalid Tailwind class strings due to missing class name separation, leading to broken or silently ignored styles

- Non-functional placeholder hooks included in production code, adding dead code and misleading API surface

- Performance anti-patterns across components (no memoization in large trees), increasing unnecessary re-renders and degrading runtime performance

- Hook dependency and cleanup inconsistencies, risking stale closures and incorrect behavior on navigation or state changes

- Inconsistent prop interface naming conventions, reducing maintainability and increasing cognitive overhead when navigating the codebase