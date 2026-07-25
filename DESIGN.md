# DESIGN.md - Matteo Bagnato Portfolio

## Context

- Artifact: portfolio and technical case study.
- Audience: technical clients. Primary action: start a conversation by email.
- Positioning: curious, technical, artisanal. Essence: dark editorial workshop.
- Mode: dark only. Density: airy, with detailed project evidence.

## Aesthetic

- Direction: **Quaderno tecnico**.
- Defining trait: editorial rules and annotations replace generic cards.
- Signature move: each project is an annotated working spread with problem, role, decisions, and outcome.
- Hero hierarchy: compact editorial opener, capped at 560px high with a restrained display scale so selected work enters the first scroll sooner.

## Typography and tokens

- Display: Newsreader. Body: IBM Plex Sans. Technical metadata: IBM Plex Mono.
- Scale: Perfect Fourth (1.333), 16px base. Spacing base: 4px.
- Colors: background `oklch(0.15 0.012 70)`, surface `oklch(0.20 0.014 70)`, ink `oklch(0.92 0.015 85)`, muted `oklch(0.66 0.015 75)`, border `oklch(0.31 0.018 70)`, accent `oklch(0.72 0.15 55)`.
- Radius: 0. No shadows; defined rules establish surfaces.
- Motion: 160ms `cubic-bezier(.23, 1, .32, 1)`, restricted to feedback and disabled for reduced-motion users.

## Accessibility and audit

- Native links and buttons, visible focus ring, 44px primary targets, no cursor replacement, and no motion required to understand content.
- Slop audit: removed gradient text, neon glow, particle/cursor/terminal decoration, skill percentages, bento grids, tilt effects, and repeated reveal choreography.
