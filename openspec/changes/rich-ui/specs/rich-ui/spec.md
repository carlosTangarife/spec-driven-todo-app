# Spec delta: rich-ui

**Change:** rich-ui. **Parent:** `openspec/specs/todo-platform-business/spec.md`. Builds on existing todo capabilities (add, list, edit, delete); no change to API or business rules.

Enhancement of **presentation and UX** only: consistent design system, efficient rendering, and maintainable styling. Behavior (create, list, edit, delete todos) is unchanged.

---

## Requirements

### R-RUI-1 Styling stack

The frontend SHALL use a **single, documented styling approach** for the todo app: either **Tailwind CSS** (utility-first, design tokens in config or CSS variables) or **Chakra UI** (component library with theme). The choice SHALL be documented in `docs/` and applied consistently.

### R-RUI-2 Design tokens

The app SHALL use a **defined set of design tokens** for at least: primary/secondary (or neutral) colors, a spacing scale, typography (font family, sizes for headings and body), and border radius. Tokens SHALL be applied so that global changes (e.g. theme tweaks) can be made in one place.

### R-RUI-3 Visual consistency

Existing screens (add-todo form, todo list, edit/delete actions) SHALL have a **consistent visual treatment**: clear hierarchy (headings vs body), readable spacing, and recognizable interactive states (default, hover, focus, disabled, loading) for buttons and inputs.

### R-RUI-4 Feedback states

Loading, empty, and error states SHALL remain **clearly distinguishable** and **accessible** (sufficient contrast, no information conveyed by color alone where critical). No change to when these states are shown; only presentation may improve.

### R-RUI-5 Performance

- Build output (JS/CSS) SHALL remain **reasonable** (e.g. Tailwind purged or Chakra tree-shaken); no heavy runtime CSS-in-JS by default.
- The UI SHALL **not introduce unnecessary re-renders**; optimization (e.g. `React.memo`) only where justified by measurement.

### R-RUI-6 Accessibility

Focus management, ARIA attributes, and color contrast SHALL be **preserved or improved**. Interactive elements SHALL be keyboard-accessible and have visible focus indicators. Target WCAG 2.1 AA where practical for the changed UI.

### R-RUI-7 Documentation

The chosen styling stack, token usage, and conventions for new UI components SHALL be documented (e.g. in `docs/stack-baseline.md` or `docs/ui-styling.md`) so future work stays consistent.

---

## Scenarios

### S-RUI-1 Apply design tokens

**GIVEN** design tokens are defined (colors, spacing, typography, radius)  
**WHEN** a developer styles a new or updated component  
**THEN** they use the shared tokens (Tailwind classes or Chakra theme)  
**AND** changing a token value updates all usages consistently

### S-RUI-2 Consistent interactive states

**GIVEN** the user is on the todo list or add-todo form  
**WHEN** they hover, focus, or trigger loading on buttons/inputs  
**THEN** the visual feedback is clear and consistent  
**AND** disabled and loading states are clearly indicated

### S-RUI-3 No behavior regression

**GIVEN** the rich-ui change is applied  
**WHEN** the user creates, lists, edits, or deletes todos  
**THEN** behavior is unchanged from the MVP  
**AND** existing tests (add, list, edit, delete flows) still pass

### S-RUI-4 Accessible and efficient

**GIVEN** the updated UI  
**WHEN** the user navigates with keyboard or uses a screen reader  
**THEN** focus order and announcements remain correct  
**AND** the bundle size and render performance do not regress significantly
