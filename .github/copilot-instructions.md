# المحامات / MAHAMAT — product and interface guidance

## Product context
- This is a static, Arabic-first demo for legal services in Algeria. Do not imply that demo data is live, that a lawyer has been verified by a bar association, or that a generated document is ready to sign.
- The current dashboard tracks local demo consultation requests only; there is no server, client registry, or case-management module yet.
- Keep legal wording careful and descriptive. Treat templates as drafts for review by a qualified Algerian lawyer; do not invent legal requirements or guarantees.
- Browser storage is local to the current device. Make persistence limitations and failures visible to users.

## Design system
- Preserve the established legal identity: deep navy, restrained warm gold, paper-like neutral surfaces, and muted green only for positive states. Use the existing CSS custom properties rather than scattered color values.
- Use IBM Plex Sans Arabic for interface text and Noto Naskh Arabic sparingly for editorial headings. Maintain comfortable line length, generous spacing, clear hierarchy, and at least 4.5:1 contrast for normal text.
- Design mobile-first and use logical CSS properties (`margin-inline`, `inset-inline`, etc.) so Arabic RTL and French LTR both align correctly. Keep forms, tables, navigation, and actions usable at narrow widths.
- Prefer simple, consistent SVG icons over emoji icons or decorative effects. Provide visible keyboard focus, 44px touch targets, accessible labels, and reduced-motion support.
- Keep loading, empty, success, and error states explicit; do not show success when local persistence fails.

## Implementation
- Preserve the dependency-free HTML/CSS/JavaScript architecture and existing behavior unless a change is required. Avoid adding frameworks or remote dependencies.
- Escape user-controlled text before rendering HTML. Use semantic HTML and keep Arabic and French strings synchronized.
- Verify JavaScript syntax, RTL/LTR behavior, and layouts at 320px, 375px, 768px, 1024px, and 1440px after interface changes.

These conventions are informed by the UI UX Pro Max design checklist: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
