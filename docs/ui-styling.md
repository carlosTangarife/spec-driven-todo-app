# UI styling

The todo app uses **Tailwind CSS** (utility-first) for styling. Design tokens and conventions are defined here so new components stay consistent.

---

## Stack choice

- **Tailwind CSS** (v3) with PostCSS and Autoprefixer.
- Config: `apps/web/tailwind.config.js`. Entry: `apps/web/src/styles.css` (imported in `main.tsx`).
- No Chakra UI or other component library; Tailwind utilities only for full control and smaller bundle.

---

## Design tokens

Defined in `apps/web/tailwind.config.js` under `theme.extend`:

| Token | Usage |
|-------|--------|
| **Colors** | `primary` (DEFAULT, hover, focus), `neutral` (50–900), `error`, `success`. Use for buttons, borders, text, feedback. |
| **Spacing** | Tailwind default scale (1–96, etc.); optional `18`, `22` if needed. Prefer `p-4`, `gap-2`, `space-y-4` for consistency. |
| **Typography** | `font-sans` (system stack). Headings: `text-xl font-semibold text-neutral-900`. Body: `text-neutral-900` or `text-neutral-600`. |
| **Border radius** | `rounded-md` (default), `rounded-lg` for cards. |

---

## Conventions for new components

1. **Containers / cards**: `rounded-lg border border-neutral-200 bg-white p-6 shadow-sm`.
2. **Primary action**: `bg-primary text-white hover:bg-primary-hover`; **secondary**: `border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50`.
3. **Inputs**: `border border-neutral-300 rounded-md px-3 py-2`; focus: `focus:border-primary focus:ring-2 focus:ring-primary/20`. Disabled: `disabled:bg-neutral-100 disabled:opacity-70`.
4. **Feedback**: Error text `text-error`; success `text-success`. Alerts: `role="alert"` and sufficient contrast (error/success colors meet AA).
5. **Accessibility**: Use `focus-visible` (global ring in `styles.css`). Keep existing ARIA and labels; do not rely on color alone for critical info.

---

## Performance

- Tailwind purges unused CSS in production (content paths in `tailwind.config.js`). No runtime CSS-in-JS.
- Avoid adding heavy dependencies; keep components lean. Use `React.memo` only when profiling shows benefit.
