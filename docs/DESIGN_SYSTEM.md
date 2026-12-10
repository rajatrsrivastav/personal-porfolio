# Portfolio design system

The first screen is for recruiter scanning. At 1440 × 900 and 390 × 844, show availability, name, role, education, proof of experience and two clear actions. Follow with a compact bento and case studies. Use near-monochrome surfaces with a single accent. Default to the OS preference, with dark as the fallback and a persisted manual override.

## Color

Map each role to a CSS variable and expose the same role to Tailwind utilities. Use solid token surfaces and reserve secondary borders for card boundaries. Where a control needs a boundary to identify it, use a border with at least 3:1 contrast.

| Variable | Dark | Light | Role |
| --- | --- | --- | --- |
| `--bg` | `#0A0B0D` | `#FAFAF9` | Page |
| `--surface` | `#111317` | `#FFFFFF` | Cards and dialog |
| `--surface-2` | `#171A20` | `#F3F3F1` | Raised surfaces and subtle fills |
| `--border` | `#23272F` | `#E4E4E0` | Decorative separators |
| `--text` | `#ECEEF2` | `#0F1115` | Headings and body |
| `--text-muted` | `#A3A9B5` | `#4B5160` | Secondary copy |
| `--text-faint` | `#7B8190` | `#6B7280` | Large text and decoration |
| `--accent` | `#7C9BFF` | `#3A5BDC` | Links, primary action, focus, active nav and one hero highlight |
| `--accent-hover` | `#9DB4FF` | `#304FCB` | Interactive accent hover |
| `--accent-ink` | `#0A0B0D` | `#FFFFFF` | Foreground on accent |
| `--success` | `#3DD68C` | `#3DD68C` | Decorative availability dot alongside a text label |

Verify actual foreground and background pairs, including links, selected states, disabled states, icon controls and focus indicators. Target 4.5:1 for normal text and 3:1 for large text and meaningful nontext controls. Accent text on light raised surfaces is allowed only if the checked pair passes. Underline links where color alone would identify them. Use at most one radial hero glow at 8% opacity and keep text solid.

## Typography and layout

| Role | Type and size |
| --- | --- |
| Display | Mona Sans, `clamp(2.75rem, 6vw + 1rem, 5rem)`, 1.02 line height, 650 weight, −0.03em tracking |
| H2 | Mona Sans, `clamp(1.75rem, 2vw + 1rem, 2.5rem)`, 1.1 line height |
| H3 | Mona Sans, 1.25rem, 1.3 line height |
| Body | Mona Sans, 16px mobile and 17px desktop, 1.65 line height, 68ch maximum |
| Small | Mona Sans, 0.875rem, 1.5 line height |
| Metadata | Geist Mono, 0.8125rem, 1.4 line height, uppercase with 0.04em tracking where appropriate |

Use a 1120px maximum container and 24px gutters on mobile. Use 12 desktop columns, four tablet bento columns and one mobile column. Space sections 96px on desktop and 64px on mobile. Use the 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px spacing scale. Cards have 12px corners, inputs 8px and pills fully rounded. Reserve shadows for floating navigation and palette. Keep text at or above 12px and body copy at or above 16px.

## Components and responsive behavior

- **Navigation.** A floating desktop pill and fixed mobile bar share the labels Home, About, Experience, Projects, Open source and Writing. Skills and Contact retain the same named anchors and are always reachable in the palette. Put the résumé action, theme toggle and palette launcher in the navigation chrome, using an auxiliary row where needed at narrow widths. Allow for safe-area insets and enough scroll padding that anchors and focus stay visible.
- **Hero and proof.** Place availability above the H1, then role, four concise proof chips, résumé and email actions, and social links. Use responsive wrapping with no text truncation. Display the keyboard hint on a real palette button.
- **About and bento.** Render the real portrait first. Pair the keyboard-operable photo switch with an informative accessible name. Use four equal-height cards on desktop for Education, Currently, Recognition and Stack at a glance.
- **Experience, projects and open source.** Use a dated timeline, case studies with browser-frame media, and a Kuadrant feature with clearly named PR states. Give activity a condensed accessible mobile disclosure and a text summary that remains readable without the graph.
- **Writing, skills and contact.** Use scannable linked rows, semantic skill groups and one centered contact card. Retain the email address and a mail link when clipboard access fails. Announce copy status in a polite live region.
- **Palette and theme.** Use a searchable modal with grouped actions, an accessible combobox, focus containment, Escape and focus restoration. Theme selection has a visible name and state.
- **Accessibility.** Use a skip link, one H1 per page, orderly headings and landmarks. Give controls 44 × 44px targets and a 2px accent focus ring with 2px offset. Decorative icons are hidden from assistive technology.

## Motion

Use 120–180ms feedback, 240–320ms below-fold entry where it helps, and a 280ms route transition where supported. Use `cubic-bezier(0.22, 1, 0.36, 1)` or a CSS spring. Cards can lift 2px and buttons can press to 0.98 scale. The availability dot is the single signature detail. Disable transforms and pulsing for reduced motion. Any reveal remains visible if JavaScript or the observer is unavailable. Avoid animating layout or hiding hero content during hydration.

Phase 0 WCAG contrast calculations for key token pairs give 7.39:1 for dark muted text on the raised surface, 6.63:1 for the dark accent on that surface and 7.49:1 for dark button text on accent. In light mode the same pairs give 7.15:1, 5.09:1 and 5.66:1. Recheck after applying the tokens to the actual components.
