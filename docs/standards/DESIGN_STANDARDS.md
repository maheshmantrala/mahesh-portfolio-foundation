# Portfolio Design and Layout Standards

## Purpose and authority

This document defines reusable visual and layout standards for the portfolio. It formalizes the existing design in `src/App.tsx`, `src/index.css`, and `docs/knowledge-base/design-preferences.md`; it is not a redesign brief. The knowledge-base preferences remain the source for owner-approved visual direction and content decisions. Follow the user's current request when it is more specific.

Copilot and contributors must read this document alongside `.github/copilot-instructions.md` and the knowledge-base documents before changing portfolio presentation. These standards govern design and layout only; they do not approve new content, professional claims, links, or assets.

## 1. Design direction

- Preserve the premium, minimal, editorial character already established by the portfolio.
- Use the current dark charcoal background (`--bg`, currently `#171716`), warm ivory foreground (`--ivory`, currently `#eee9df`), and coral accents (`--coral` and `--coral-soft`, currently `#f27b5c` and `#e9a28c`). Use the existing surface and line tokens for cards and separators.
- Support the coordinated light theme through the same semantic CSS variables: warm ivory background (`#f7f5f0`), charcoal foreground (`#242321`), existing coral accent (`#f27b5c`), and darker secondary coral (`#a94730`). Keep both palettes centralized in `src/index.css` and selected with `data-theme` on the root HTML element.
- Initialize theme from the saved visitor choice or operating system preference before first paint. Persist explicit choices and keep the compact accessible theme control in the existing navbar.
- Continue using the existing serif stack for large editorial headings, sans-serif text for body copy and controls, and monospace text for compact technical labels and metadata.
- Keep hierarchy clear through typography, alignment, restrained borders, and whitespace. Do not introduce additional accent colors, decorative systems, or competing type styles without an approved design decision.
- Preserve the distinction between the editorial page structure and restrained project-card artwork. Keep project visuals consistent with their documented purpose and do not imply illustrations are product screenshots.

## 2. Layout and content containers

- Use one shared centered content grid for the wordmark, hero, all page sections, and footer. The current maximum content width is **1180px**.
- At widths above 1440px, keep the content centered at that maximum width. At narrower viewports, use the responsive page gutters in the spacing and breakpoint rules below.
- Align the sticky navbar's inner content to the same grid. Its side padding should resolve to the same outer edges as `.section-wrap`; do not create a second independent alignment system.
- Keep section-level layout inside the shared container. Child grids may divide that width into columns, but must not add another copy of page gutter padding.
- Avoid arbitrary nested margins, repeated container padding, and per-section width calculations. Use the shared container and spacing tokens; use local padding only when it is intrinsic to a component such as a card.
- Keep long-form text at a readable measure. Existing copy uses a maximum width near 500–560px; preserve that restrained measure instead of stretching paragraphs across the full grid.

## 3. Section spacing standards

Define spacing in `:root` and adjust tokens at breakpoints. Use these token names and practical starting values, keeping them centralized rather than adding new one-off section values:

```css
:root {
  --page-max: 1180px;
  --page-gutter: 48px;
  --section-space: clamp(36px, 3.5vw, 52px);
  --section-space-compact: clamp(28px, 2.8vw, 40px);
  --section-lead-gap: 20px;
  --heading-content-gap: 36px;
  --heading-content-gap-compact: 28px;
  --heading-content-gap-mobile: 24px;
  --content-gap: 24px;
}
```

The current `.section-space` and compact Skills lead-in establish the baseline. Keep the Skills lead-in modestly shorter than standard section spacing, as the owner requested. The shared defaults are `--section-space: clamp(36px, 3.5vw, 52px)` and `--section-space-compact: clamp(28px, 2.8vw, 40px)`. At mobile widths up to 680px, use `32px` and `26px`; at narrow widths up to 380px, use `28px` and `22px` respectively. The shared label-to-heading gap is `20px`, the desktop heading-to-content gap is `36px`, and the Skills heading-to-list gap is `28px`; use `24px` for heading-to-content spacing on mobile. Changes should be made to tokens, not repeated selector overrides.

- Let content determine section height. Do not set fixed heights on content sections or use `100vh` as a default section height.
- A minimum height is acceptable for a visually composed element such as the hero or an artwork panel, provided content can expand it without clipping. Keep the desktop hero minimum responsive, within roughly 540–600px, and remove the minimum on mobile so content determines its height.
- Keep the section label-to-heading gap at `--section-lead-gap`. Use `--heading-content-gap` between a heading row and its main content on wide layouts, `--heading-content-gap-compact` for the Skills lead-in, and `--heading-content-gap-mobile` on mobile.
- Keep paragraph and item spacing consistent within a component. Use `--content-gap` or a small documented component token rather than unrelated margins on every child.
- Avoid large blank lead-ins, excessive space between sections, and margins that compound with section padding. Check collapsed visual rhythm at each breakpoint.

## 4. Typography

Preserve the existing type roles and responsive scaling. The ranges below are targets, not reasons to override the current design without a visible need:

| Role | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Main hero heading | `clamp(48px, 5.2vw, 72px)` | Scale within the same range to fit the hero column | `clamp(49px, 13vw, 74px)`; reduce only if wrapping becomes awkward |
| Section headings | `clamp(56px, 5.5vw, 68px)` | Keep editorial scale where the heading and side note fit | `clamp(43px, 10.5vw, 58px)`; Writing may use its current smaller range |
| Body copy | 18px | 16–18px | 16px, with lead paragraphs allowed 18px |
| Navigation | 16–17px | 16px in mobile menu | 16px in mobile menu |
| Project descriptions | 17–18px | 16–18px | 16px |
| Technical labels and metadata | 11–12px | 10–12px | 10–12px; never shrink below comfortable legibility |

- Use the existing serif stack for `h1` and `h2` and maintain their light editorial weight and tight but readable tracking. Use sans-serif body text and the existing monospace stack for labels, indexes, and technology tags.
- Use body line heights around 1.65–1.8, display heading line heights around 1.0–1.12, and compact label line heights around 1.4–1.5.
- Prefer `clamp()` for fluid display sizes and use the established media queries for layout changes. Avoid abrupt size jumps between breakpoints.
- Prevent awkward heading wraps with sensible line lengths and responsive sizing. Existing intentional `<br>` breaks may remain where they support the approved editorial composition; do not add hard breaks that cause overflow at narrow widths.
- Keep contrast readable against charcoal surfaces, including muted copy, metadata, borders, and hover/focus states.

## 5. Component alignment

All components align to the shared 1180px grid and use the same left and right content edges. Inner columns may have their own measured widths, but must remain inside that grid.

- **Navbar:** Keep the wordmark, navigation, and actions vertically centered in the shared header row. Align the desktop navigation within the same maximum width and maintain a clear focus state. On mobile, align the menu panel to the viewport edges while its links follow the mobile page gutter.
- **Hero:** Keep copy and portrait as balanced columns on desktop, with the current text-first/visual-second composition. Align the hero copy to the section grid. Keep the toolkit baseline aligned to the hero container and avoid overlap with the copy or portrait. Stack the visual below the copy on mobile while preserving a comfortable reading order. Place the toolkit line in normal document flow on mobile so the hero does not reserve empty space for an absolutely positioned element.
- **About:** Keep the heading and narrative as a two-column editorial layout on wider screens, with body copy at a readable measure. Stack them on mobile. Align the experience strip to the same grid rather than making it a nested container.
- **Skills:** Align the section label, heading row, skill list, and context note to the same grid. Keep rows orderly, with index, category, technology list, and decorative arrow in their established columns. Collapse to readable stacked rows on mobile.
- **Experience timeline:** Align the company heading and summary to the section grid. Keep the timeline rule, nodes, and cards visually connected. Cards may inset to make room for the timeline marker, but their content must not create a second page grid. Stack card detail columns at mobile widths.
- **Project cards:** Keep the project grid aligned to the container. Preserve the featured SummarAI composition and the equal secondary-card rhythm on desktop. Use consistent artwork proportions and internal content padding. Stack cards and artwork above card text on mobile.
- **Writing:** Keep the writing panel inside the shared grid, with index, text, and decorative mark aligned as one component. Reflow the mark and copy at mobile sizes without allowing decorative content to push beyond the card.
- **Contact:** Keep the heading and contact details in a measured two-column layout on wide screens. Stack them on mobile; allow long addresses to wrap rather than widening the page.
- **Footer:** Use the same content width and gutters as all sections. Keep the mark, short footer text, back-to-top link, and any secondary note aligned on desktop; reflow cleanly on narrow screens.

## 6. Navigation behavior

- Show the sticky navbar at the top of the page.
- After the user scrolls down, hide it; reveal it while scrolling up. Always restore it near the top of the page.
- Keep the navbar visible while a navbar link's native anchor scroll is in progress, then resume the normal hide-on-down/reveal-on-up behavior.
- Preserve active-section highlighting for the current section, using the existing `aria-current="location"` behavior or an equivalent accessible treatment.
- Ensure anchor navigation accounts for the sticky header height. Keep `scroll-padding-top` or an equivalent `scroll-margin-top` aligned with the actual responsive header height.
- Keep the mobile menu keyboard accessible, operable with a clearly labeled button, and closable by selecting a destination. Keep focus visible and do not hide the header while it contains focus or while the menu is open.
- When reduced motion is requested, keep navigation usable and avoid relying on animated transitions for state or feedback.

## 7. Responsive standards

Use the existing layout breakpoints as the default: **900px** for tablet navigation/layout adaptation, **680px** for single-column mobile composition, and **380px** for narrow-phone refinements. Add a breakpoint only when a real layout need is demonstrated.

- **Desktop (1440px):** Center the 1180px grid, leaving approximately 130px outer margins at exactly 1440px. Keep desktop navigation visible, maintain editorial multi-column layouts, and prevent text measures from becoming too wide.
- **Tablet (768px):** Use approximately 28px side gutters. Switch to the accessible mobile navigation at the established tablet breakpoint. Rebalance or stack columns when needed; do not squeeze multi-column content until labels and copy become cramped.
- **Mobile (430px and 390px):** Use approximately 20px side gutters. Stack hero, About, Contact, and project layouts; keep cards and artwork within the viewport. Maintain comfortable touch targets and allow technology tags and long text to wrap.
- **Mobile (375px):** Use approximately 16px side gutters at the narrow-phone breakpoint. Check headings, metadata, buttons, timeline cards, contact links, and footer for clipping or overflow.
- At all widths, prevent horizontal overflow, overlapping columns, cut-off focus outlines, and unnecessary vertical gaps. Do not use `overflow-x: hidden` as a substitute for fixing an element that exceeds its container.
- Test responsive behavior at the specified widths and at intermediate widths where a layout transition occurs.

## 8. Animation and accessibility

- Preserve existing subtle reveal, hover, and navbar animations. Keep duration and movement restrained; animations should support hierarchy and feedback rather than delay access to content.
- Section reveal content should replay when it re-enters the viewport (`once: false` or equivalent). Hero entrance animation should run once on initial load. Avoid stagger delays that make a whole section feel slow to read.
- Respect `prefers-reduced-motion`: remove or greatly reduce movement, disable smooth scrolling where appropriate, and ensure all content remains immediately visible and usable.
- Preserve semantic landmarks, headings in logical order, descriptive accessible names, and the skip-to-content link. Interactive controls must work by keyboard and have visible focus indicators.
- Maintain readable text and control contrast against both the page background and card surfaces. Do not communicate active state, errors, or interaction through color alone.
- Keep decorative graphics hidden from assistive technology when they convey no additional content; provide useful alternative text for meaningful images.

## 9. Implementation rules

- Reuse shared CSS variables and existing reusable components before adding new styles. Add a token only when it represents a recurring design decision.
- Use semantic CSS custom properties for all theme-dependent colors. Do not add component-level hardcoded colors for one theme; update both centralized palettes instead.
- Avoid arbitrary one-off spacing values when a shared spacing token or component rule fits. Keep truly intrinsic values local and explain their component purpose through the selector and structure.
- Avoid `!important` unless a documented browser or third-party constraint makes it necessary.
- Do not append duplicate CSS overrides to counter earlier rules. Edit the owning rule or breakpoint rule so each component has one clear source of truth.
- Keep media-query adjustments grouped at the existing breakpoints and make responsive changes through the shared tokens where practical.
- Do not change portfolio content, add professional claims, or invent writing, links, contact details, or project details while making visual improvements. Follow `.github/copilot-instructions.md` and knowledge-base approval rules.
- Make small improvements within the current visual identity. Do not redesign the portfolio or replace the established typography, colors, section order, or component character without an approved request.
- Do not change application code or CSS as part of a documentation-only task.

## 10. Design validation checklist

Before considering a layout or styling change complete, verify the applicable items below:

- [ ] Navbar, hero, section content, and footer share consistent horizontal alignment.
- [ ] Page gutters remain consistent at desktop, tablet, mobile, and narrow-phone widths.
- [ ] No excessive vertical gaps appear above headings, between section label and heading, or between sections.
- [ ] Standard and compact section spacing follow the shared responsive tokens.
- [ ] Section heights are content-driven; no content is clipped by fixed heights or unnecessary viewport-height rules.
- [ ] Desktop layout is coherent at 1440px.
- [ ] Tablet layout is coherent at 768px.
- [ ] Mobile layouts work at 430px, 390px, and 375px without horizontal overflow.
- [ ] Navbar is visible at page top, hides on downward scroll, reveals on upward scroll, and tracks the active section.
- [ ] Anchor targets are not obscured by the sticky navbar; mobile navigation remains keyboard accessible.
- [ ] Heading, body, navigation, project-description, and technical-label typography remain consistent and readable.
- [ ] Section reveals replay on re-entry; hero animation runs once; reduced-motion settings are respected.
- [ ] Keyboard focus is visible, content is semantically structured, and text contrast remains readable.
- [ ] No arbitrary one-off spacing, duplicate CSS overrides, or unnecessary `!important` declarations were introduced.
- [ ] Production build succeeds after implementation changes.
