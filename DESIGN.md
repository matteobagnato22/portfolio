# DESIGN.md - Matteo Bagnato Portfolio

## Context

- Artifact type: portfolio and technical case study.
- Positioning: technical and creative, for technical clients.
- Audience: product teams and clients who need software made clearer | Primary action: start an email conversation.
- Adjectives: curious, technical, crafted.
- Essence: black, engineered, direct.
- Proposition: concrete product decisions matter more than decorative noise.
- Mode: dark only | Density: airy with dense evidence in case studies.
- Stack: React, TypeScript, Vite, Cloudflare Workers Static Assets.
- Accessibility bar: WCAG 2.2 AA, keyboard-first, reduced-motion aware.

## Aesthetic

- Direction: Blackframe.
- Defining trait: full-width black fields, uppercase D-DIN typography, and visible structural rules.
- Signature move: the hero is a pure typographic statement with no photo, gradient, or decorative illustration.

## Typography

- Display and body: self-hosted D-DIN Regular and D-DIN Bold under SIL OFL 1.1.
- Scale: 16px base; display 80px, section 60px, card 48px, body 16px, metadata 12px.
- Weights: 400 and 700. Body line-height 1.55 to 1.7. Long-form measure 65 to 75ch.
- Uppercase is reserved for headings, metadata, navigation, and actions.

## Color

- Strategy: monochrome technical palette with contrast as the only accent; no indigo, neon, or decorative color.
- Palette: canvas `oklch(0 0 0)` / `#000`; surface `oklch(0.04 0 0)` / `#0a0a0a`; panel `oklch(0.07 0.01 285)` / `#111115`; foreground `oklch(1 0 0)` / `#fff`; muted `oklch(0.82 0 0)` / `#c8c8ce`; border `oklch(0.28 0.01 285)` / `#3a3a3f`.
- Text and borders never rely on color alone; labels and structure carry meaning.

## Spacing, radius, shadow

- Spacing base: 8px with a 4px micro-step.
- Radius: 0 for structural panels, 32px for primary CTA pills.
- Shadow: none. Elevation comes from surface lightness and defined borders.

## Layout and composition

- Grid: editorial 10-column section headers and asymmetric project entries.
- Hero: `100svh`, bottom-aligned copy, no media layer.
- Project and case-study pages are text-led; no photo, screenshot, illustration, or visual placeholder is rendered in page content.
- Responsive: desktop-first editorial composition with a dedicated <=767px mobile navigation and single-column flow.

## Components and states

- Buttons: outlined primary CTA with hover, active, focus, and reduced-motion-safe feedback.
- Links: persistently underlined text links with keyboard-visible focus.
- Navigation: native links and buttons; mobile menu supports Escape, focus return, and Tab wrapping.
- Empty and unavailable project states are written copy, never blank space or fake links.
- Focus ring: 2px white ring with 5px offset, never removed.

## Motion

- Duration: 160ms for color, background, and menu icon feedback.
- Only opacity, color, background, and transform transitions are used.
- `prefers-reduced-motion: reduce` disables scroll and icon transitions.

## Iconography

- No icon library. The visual system uses text, arrows, rules, and a single geometric F mark.
- Decorative marks are `aria-hidden`; interactive controls remain native and named.

## Imagery and illustration

- Mode: no photographs, screenshots, illustrations, or page-level image assets.
- Do: use text, structure, rules, and technical detail to communicate product evidence.
- Avoid: stock imagery, AI imagery, generated visual replacements, generic gradients, blobs, decorative screenshots, and photo placeholders.
- Text-over-image contrast: not applicable because production contains no page imagery.

## Accessibility

- Contrast: monochrome palette selected for WCAG AA contrast.
- Focus: visible on every interactive element and returned after mobile menu close.
- Keyboard: navigation, language toggle, links, and menu fully operable without a pointer.
- Targets: 44px preferred for controls; 24px minimum.
- Color independence: yes | Reduced motion: yes | Language: document `lang` and metadata update with the selected dictionary.

## Tokens

```css
:root {
  --canvas: #000;
  --surface: #0a0a0a;
  --panel: #111115;
  --ink: #fff;
  --muted: #c8c8ce;
  --hairline: #3a3a3f;
  --font: 'D-DIN', 'Arial Narrow', Arial, sans-serif;
}
```

- Adapter: plain CSS custom properties.

## Cards and surfaces

- Surfaces use a defined edge or a lightness step, never a border plus shadow.
- Content sections use structural rules and text hierarchy; no nested marketing cards or generated visual replacements.

## Slop audit

- Date: 2026-08-13 | Result: fixed placeholder and photo violations.
- Notes: removed raster/photo assets, removed hero placeholder copy, and removed all page-level visual replacements. Automated accessibility and manual responsive checks remain release gates.

## Changelog

- 2026-08-13: Removed all photos, raster assets, and page-level visual replacements; completed bilingual copy, route metadata, and Cloudflare security/deploy rules.
- 2026-08-02: Established Blackframe typography, monochrome tokens, and accessible placeholder contract.
