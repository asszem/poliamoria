# Jealousy Guide — UI/UX Redesign Handoff

**Project:** https://asszem.github.io/feltekenyseg/\
**Repository:** https://github.com/asszem/feltekenyseg\
**Review date:** 10 December 2026  
**Target:** Modern, mobile-first, dark-themed static website on GitHub Pages  
**Audience:** Hungarian-speaking visitors looking for practical, non-judgmental guidance about jealousy in relationships

---

## 1. Executive summary

The site already has a clear point of view and a strong content foundation. Its central message is humane and easy to understand: jealousy is an emotion that deserves attention; people can take responsibility for how they respond to it. The two main pathways—**“Én vagyok féltékeny”** and **“A partnerem féltékeny”**—are valuable and should remain equally prominent.

The current implementation is a lightweight, single-page static site with semantic HTML, anchor navigation, native disclosure elements, CSS variables and small vanilla JavaScript modules. This is a good foundation. The redesign should preserve it rather than introduce a framework or a build-system rewrite.

The main opportunity is to make the content feel like a carefully designed, approachable guide rather than a long document with basic styling. The current top navigation exposes only three destinations, although the page has many major sections. The page uses a simple light palette, a limited typography system and mostly generic section/card styling. Readers need clearer wayfinding, stronger visual hierarchy and more consistent components as they move through the long page.

### Recommended direction

Create a **calm, editorial, dark interface** with warm near-black / deep forest surfaces, soft off-white text and a restrained sage-green accent. The site should feel thoughtful, grounded and welcoming—not clinical, dramatic, neon, or like a generic SaaS dashboard.

Prioritize these outcomes:

1. Make it immediately clear where a visitor should start.
2. Keep the two jealousy pathways equally visible and easy to return to.
3. Make a long single-page guide easy to scan and navigate.
4. Turn exercises, questions and resources into consistent, reusable components.
5. Improve mobile navigation and reading comfort.
6. Preserve privacy, safety messaging, accessibility and no-JavaScript content access.

---

## 2. Review scope and evidence

This review used:

- The currently published page and its content hierarchy.
- The repository's current `index.html`, section HTML, CSS variables, main stylesheet and exercise JavaScript.
- The existing project instructions in `AGENTS.md`.

The live page and source code were inspected, but a rendered browser screenshot at multiple viewport sizes was not available during this review. Therefore, this handoff focuses on verifiable structure, CSS and interaction patterns. It avoids claiming pixel-specific defects that could only be confirmed visually. The implementer should complete the viewport checks in Section 12 before calling the redesign finished.

### Existing strengths to preserve

- Strong and empathetic lead message: “A féltékenység egy érzés. Kezdjünk vele valamit.”
- Equal prominence for the two main perspectives: being jealous and responding when a partner feels jealous about your connections with other people.
- Thoughtful distinction between an emotion and the behaviour that follows it.
- Good balance between self-reflection, practical coping tools and relationship communication.
- The page acknowledges that the emotion may remain painful even after it is understood.
- Clear safety distinction between jealousy as an emotion and controlling or abusive behaviour.
- Useful support links, privacy information and transparent author positioning.
- Semantic HTML, a skip link, visible focus styling, native `<details>` elements and no-framework JavaScript.
- Build-time rendering of JSON content into static HTML, keeping the site accessible without client-side rendering.

**Do not rewrite or dilute the core content as part of a visual redesign.** Any copy change beyond labels needed for navigation should be proposed separately for approval.

---

## 3. Current UX findings

| Area | Current state | UX impact | Recommended change |
|---|---|---|---|
| Global navigation | Desktop and mobile navigation expose only the two jealousy pathways and additional help. | Visitors cannot discover the understanding section, exercises, reflection questions, shared practices or resources from the main navigation. | Introduce a complete but compact information architecture in the global navigation, with a mobile-friendly menu. |
| Long-page wayfinding | All content sits on one long page. The home section has useful quick links, but there is no comprehensive section index. | Readers can lose their position or have to scroll extensively to find a resource again. | Add a clear “On this page” index and contextual jump links. Keep stable anchor IDs. |
| Hero | The core message and two main links are strong. The introduction, disclaimer, quote, navigation cards, author explanation and principles are all close together. | The most important first action competes with secondary information. | Give the hero a clearer hierarchy: eyebrow, headline, short intro, two main path cards and one quick-help link. Move longer context lower. |
| Author introduction | Personal positioning appears early in the homepage flow. | It is important context, but it interrupts the visitor's task-oriented route into the guide. | Keep a short first-person note on the home page; place the fuller author section near the end. |
| Content hierarchy | Sections are separated mainly by spacing and a border. Headings have only limited global styling. | The page can read like a continuous article rather than a sequence of useful chapters. | Add a coherent type scale, section headers, chapter introductions, content widths and repeatable visual patterns. |
| Cards | Homepage cards, exercise cards, question groups and resource cards use a small number of generic styles. | Different content types do not have a clear visual identity or consistent metadata hierarchy. | Define component styles for path cards, topic cards, exercises, question groups, resource cards and callouts. |
| Exercise discovery | Exercises are grouped in disclosure cards and include a category filter. | Useful functionality exists, but the filter and cards need stronger visual hierarchy and more obvious interaction states. | Style the filter as accessible category chips or a segmented control on wide screens, retaining a native select fallback on narrow screens. Improve exercise-card metadata and open states. |
| Reflection questions | Questions are grouped by topic. | This is useful content, but it needs to be presented as a low-pressure reflection tool rather than another block of long text. | Use clear accordion groups, readable question spacing and an optional “choose a question” feature only as a later enhancement. |
| Resources | Sources are displayed in cards, but the visual distinction between resource type, title, summary and external link can be clearer. | Readers may have difficulty evaluating which source is useful for them. | Add consistent resource metadata, category tags, short summaries and a clear external-link affordance. |
| Support and safety | Safety information is present and important. | This content must remain easy to find, even if it is visually quieter than the main pathways. | Create a distinct support section and keep a direct “További segítség” route in global navigation and the footer. |
| Visual theme | Current variables use a warm light background, dark text, forest-green accent and pale panels. | The visual appearance does not match the requested dark direction. | Replace the palette with a dark, warm-neutral design system and validate contrast. |
| Typography | Body type is system sans-serif; the stylesheet has a limited heading scale. | The page lacks a deliberate editorial rhythm and clear distinction between headings, lead text, metadata and body copy. | Establish a type scale and line lengths. Use local/system font stacks; do not add an external font without approval. |
| Responsive layout | The current CSS has a responsive card grid and a desktop/mobile navigation breakpoint. | Some parts are responsive, but the complete page needs explicit small-screen, tablet and desktop QA. | Design mobile-first and verify key interactions at the target widths in Section 12. |

---

## 4. Design concept: calm dark editorial

### 4.1 Visual principles

- **Warm dark, not pure black.** Use a deep charcoal with a subtle green undertone.
- **Soft contrast.** Use warm off-white for main text and a readable muted tone for secondary text.
- **One primary accent.** Use sage / soft mint for key links, active states and primary actions.
- **A secondary warm accent.** Use muted amber for gentle attention or informational notes. Reserve red for genuine risk or destructive states.
- **Quiet surfaces.** Separate sections with surface tone, spacing and subtle borders instead of strong shadows or excessive gradients.
- **Editorial typography.** Use a clear sans-serif body face and optionally a restrained system serif for the main headline. No external font is required.
- **Purposeful cards.** Cards should clarify choices or group related information. Do not put every paragraph inside a card.
- **Motion should be subtle and optional.** Respect `prefers-reduced-motion`.

Avoid neon purple gradients, glassmorphism, oversized decorative blobs, heavy shadows, excessive rounded capsules and dense dashboard-like layouts.

### 4.2 Suggested color tokens

These are starting values, not final approved colors. The implementer must test actual text and control combinations against WCAG AA contrast requirements.

| Token | Suggested value | Intended use |
|---|---|---|
| `--color-bg` | `#101512` | Main page background |
| `--color-surface` | `#171F1B` | Header, cards and section surfaces |
| `--color-surface-raised` | `#202A24` | Hovered/expanded cards, inputs and nested panels |
| `--color-border` | `#34443A` | Dividers, card outlines and form borders |
| `--color-text` | `#F1F4EF` | Primary text and headings |
| `--color-text-muted` | `#B5C0B7` | Secondary text, descriptions and metadata |
| `--color-accent` | `#B8DCC2` | Links, primary accent and selected states |
| `--color-accent-strong` | `#91C3A4` | Hover/active accent where contrast remains sufficient |
| `--color-accent-ink` | `#122018` | Text on accent-filled buttons |
| `--color-focus` | `#E8B978` | Keyboard focus indicator |
| `--color-warning` | `#E9C07A` | Non-emergency caution and informational callouts |
| `--color-danger` | `#F0A5A5` | Safety warnings and destructive/error feedback |

Implementation notes:

- Add `color-scheme: dark` to the root so native controls use a compatible dark appearance.
- Do not use muted text for essential information unless it meets contrast requirements.
- Do not use color alone to communicate status; pair color with text or an icon and label.
- Keep links visibly distinguishable from surrounding text; underline inline text links.
- Avoid using the warning/danger palette for routine decoration.

### 4.3 Typography and reading widths

Suggested system font stacks:

```css
--font-body: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
  "Segoe UI", sans-serif;
--font-display: ui-serif, Georgia, Cambria, "Times New Roman", serif;
```

Use the serif stack only if it looks coherent with the rest of the interface. A sans-serif-only design is also acceptable.

Suggested type scale:

- Hero title: `clamp(2.5rem, 6vw, 4.75rem)`, tight line-height, max width around 13–16 characters per line.
- Section title: `clamp(1.9rem, 3.5vw, 2.75rem)`.
- Subsection title: `1.25rem–1.5rem`.
- Body: `1rem–1.125rem`, line-height `1.65–1.75`.
- Lead paragraph: `1.125rem–1.25rem`, line-height around `1.6`.
- Metadata: `0.8rem–0.9rem`, with adequate contrast.

Use approximately `65–72ch` for long-form reading. Use a wider container for the hero, card grids and navigation, while keeping paragraphs comfortably narrow.

### 4.4 Spacing, borders and radii

Create reusable spacing tokens rather than ad hoc values. A simple 4/8-point rhythm is sufficient:

- Small inline gap: 0.5rem
- Standard gap: 1rem
- Card padding: 1.25rem–1.5rem
- Section vertical spacing: `clamp(3.5rem, 7vw, 6rem)`
- Card radius: 1rem
- Small control radius: 0.5rem
- Borders: 1px solid a low-contrast border token

Use subtle borders and surface changes before adding shadows. The page should remain calm and readable.

---

## 5. Target information architecture and navigation

Keep the current single-page structure for this iteration. It is suitable for a GitHub Pages guide, and the existing anchor IDs should remain stable so direct links continue to work.

### 5.1 Global navigation

Recommended desktop navigation:

1. **Féltékenység** (brand / home)
2. **Megértés** (`#understanding`)
3. **Én vagyok féltékeny** (`#when-i-am-jealous`)
4. **A partnerem féltékeny** (`#when-partner-is-jealous`)
5. **Gyakorlatok** (`#exercises`)
6. **Közös kapcsolódás** (`#together`)
7. **Források** (`#resources`)
8. **További segítség** (`#support`)

If the available width becomes tight, group secondary destinations under a visible “Tartalom” disclosure menu rather than shrinking the text too far. Keep the two main pathways prominent.

### 5.2 Header behaviour

- Use a compact sticky header on desktop, with an opaque or near-opaque dark surface so content remains readable behind it.
- Add a subtle bottom border; do not use a heavy drop shadow.
- On mobile, show the brand and a clearly labelled menu button/disclosure.
- When a mobile navigation link is selected, close the menu after navigation.
- Make sure the menu can be opened, navigated and closed using a keyboard.
- Use `aria-expanded` and an accessible name if implementing a custom menu button. Native `<details>/<summary>` is acceptable if its behaviour is retained and tested.
- Add `scroll-margin-top` to every anchor target to avoid headings being hidden beneath the sticky header.
- Provide a visible active/current section state where practical. The page must remain navigable if JavaScript is unavailable.

### 5.3 Section index

Add a compact “Az oldalon” / “Tartalom” area after the hero. On desktop it can be a horizontal set of links or a narrow sticky side index beside the main reading column. On mobile it should collapse into a simple native disclosure.

Do not create a second complicated navigation system. The purpose is to make the long page easier to scan and revisit.

### 5.4 Footer navigation

Keep the footer concise and useful. Group links under:

- Témák: Megértés, Gyakorlatok, Önismeret, Közös kapcsolódás.
- Segítség: További segítség.
- Az oldalról: A készítőről, Források, Adatvédelem, Impresszum.

Keep the source-review date visible and easy to update.

---

## 6. Page layout and component recommendations

### 6.1 Homepage / hero

**Goal:** Help a visitor choose a route in seconds.

Recommended order:

1. Small eyebrow: “Személyes tapasztalat • önismereti és kapcsolati útmutató”.
2. Existing headline, kept as the main hero statement.
3. One short introductory paragraph, ideally no wider than 60–65ch.
4. Two equal primary pathway cards:
   - “Én vagyok féltékeny” — “Amikor bennem jelenik meg az érzés.”
   - “A partnerem féltékeny” — “Amikor a partnerem féltékenységet él át a másokkal való kapcsolataim vagy kapcsolódásaim miatt.”
5. One smaller quick-action link for “Most nagyon erős a féltékenység” leading to `#quick-support`.
6. A short trust/disclaimer note with a link to “A készítőről” and “További segítség”.

The two pathways should have equal visual weight and remain clearly visible above the fold on a typical phone. Do not make one look like the default or more legitimate choice.

Use an icon only if it improves recognition. Avoid gender-coded icons or imagery.

### 6.2 Quick orientation cards

Keep the four existing routes—Megérteni, Megküzdeni, Kapcsolódni, Felfedezni—but make them visually secondary to the two main pathways.

- Use a two-column grid on mobile only if the cards remain comfortably readable; otherwise stack them.
- Use a three- or four-column grid on wider screens.
- Give the full card a clear hover/focus state if the whole card is clickable.
- Ensure the accessible link name describes the destination, not only “Tovább” or “Részletek”.

### 6.3 Main content sections

Every major section should use the same structure:

- Section number or small eyebrow label (optional, understated).
- Clear H2 title.
- A short lead paragraph explaining what this section helps with.
- Consistent internal spacing and a narrow reading column.
- Related links at the end, so readers can move to a relevant exercise or next section.

Alternate surface treatment sparingly. For example, use the base background for most reading sections, then a slightly raised surface for selected practical sections. Avoid alternating every section between different colors.

### 6.4 “A féltékenység megértése”

- Preserve the six existing topic blocks.
- Use a readable article layout, not a six-card dashboard.
- Give examples a consistent “Példa” treatment.
- Render reflective questions as short lists or quiet callouts.
- Use a distinct visual callout for the central idea “A féltékenység mint jelzés”.
- Keep “Érzés és reakció” as an interactive activity, with the static comparison available as a fallback.
- Add contextual links to related exercises without repeating long content.

### 6.5 “Ha én vagyok féltékeny”

- Present the seven-step process as a vertical timeline or numbered step list.
- Make the “Most nagyon erős a féltékenység” quick-support panel easy to spot near the beginning.
- Present the five common situations as separate, scannable subsections or disclosure panels.
- Keep the wording supportive and non-prescriptive; do not style the steps as a clinical treatment protocol.
- End with direct links to “Tények és történetek”, “Érzelmi elsősegély” and the reflection questions.

### 6.6 “Amikor a partnerem féltékeny”

- Use the same visual structure as the previous pathway so both perspectives feel equally important.
- Present the six steps as a numbered list or timeline.
- Use two-column comparison only on wide screens for “Kevésbé segítő reakció / Lehetséges alternatíva”; stack the pair on mobile.
- Keep “Amit vállalhatok – és amit nem” visually balanced, with accessible headings and bullet lists.
- Give “Amikor a féltékenység kontrollá válik” a clearly differentiated, calm safety callout. It must not be hidden inside an accordion by default.
- Link directly to the support section from this callout.

### 6.7 Exercise library

The current exercise content and filtering should be retained, but made easier to scan.

Each exercise card should display:

- Exercise name.
- Category tag.
- Estimated time.
- Format: individual, shared or pair-based.
- One-sentence purpose.
- A clear disclosure affordance.

Inside an open exercise:

- Keep instructions and prompts in a consistent order.
- Use adequate vertical spacing between fields.
- Give each form field a visible label.
- Place “Válaszaim másolása” after the fields.
- Use a clear status message after copy success or failure.
- Keep the privacy note before the exercise list, but render it as a calm information note rather than a large warning panel.

Filter behaviour:

- Keep “Összes” and the four categories.
- On wide screens, use accessible filter buttons/chips if the selected state is clear without color alone.
- On narrow screens, a native `<select>` is acceptable and may be preferable.
- Always show the result count.
- Filtering must not erase answers in cards that become hidden.
- A direct URL to an exercise must reveal that exercise even if it is outside the currently selected filter.
- The full exercise content must remain available when JavaScript is disabled.

### 6.8 Reflection questions

- Keep the seven existing topic groups.
- Use native `<details>/<summary>` accordions with clear open/closed indicators.
- Show a short explanatory sentence for each group where helpful.
- Do not collapse all questions into a single long accordion.
- Keep each question readable as an individual line or bullet.
- Optional random-question selection is out of scope for this redesign pass.

### 6.9 Shared relationship practices

- Present the four shared topics as practical modules.
- Use a consistent format: when to use it, how to do it, questions to ask and an important boundary/consent note.
- Make clear that shared check-ins are not recommended where coercion, intimidation or abuse makes joint discussion unsafe.
- Cross-link to the “Amikor a partnerem féltékeny” guidance and relevant exercises.

### 6.10 Resources

- Use a two-column grid on desktop and a single column on mobile.
- Every resource card should have a consistent hierarchy:
  1. Resource type/category.
  2. Title and author/organization.
  3. Year or publication date if known.
  4. Short description.
  5. Topic tags.
  6. External link with a clear label.
- Separate expert/academic material, practical guides and support services visually, but do not imply that every resource has the same evidential status.
- Make external links recognizable as external links.
- Preserve the requirement to verify support-service availability and audience before publication.

### 6.11 Support, about, privacy and imprint

- Give “További segítség” a clear, high-visibility section heading and direct navigation route.
- Use a distinct warning treatment for immediate danger and the emergency number.
- Keep support-service eligibility and availability details beside each relevant service.
- Keep the author introduction concise, personal and transparent about lived experience rather than professional credentials.
- Put privacy and imprint links in the footer; keep the full content accessible through anchor links.

---

## 7. Responsive layout specification

Use a mobile-first approach. Suggested layout constraints:

| Viewport | Layout behaviour |
|---|---|
| 320–389 px | Single-column content, stacked main path cards, compact menu, full-width controls, no horizontal overflow. |
| 390–767 px | Single-column reading flow; selected quick-link cards may use two columns only when labels fit comfortably. Mobile menu remains available. |
| 768–1023 px | Wider content column; two-column card grids where suitable; avoid desktop navigation if it becomes crowded. |
| 1024–1439 px | Full desktop navigation; centered content; two-column exercise/resource grids; optional sticky section index. |
| 1440 px and above | Preserve a readable content width; do not stretch paragraphs across the viewport. Use extra space for margins and navigation, not wider body copy. |

Additional requirements:

- Body text should remain at least 16px.
- Interactive targets should be comfortably touchable (aim for at least 44px high where practical).
- No horizontal scrolling at 320px width.
- Tables must stack, scroll within a labelled region, or become comparison blocks on small screens; avoid forcing the entire page to overflow.
- The sticky header must not obscure anchor destinations or focused elements.
- Text must remain usable at 200% zoom.

---

## 8. Interaction and motion

Keep JavaScript minimal and progressive.

### Required interactions

- Mobile menu open/close and close after selecting a destination.
- Active section indicator where it can be implemented simply and robustly.
- Exercise category filtering, result count and deep-link opening.
- Exercise accordions and reflection-question accordions.
- Reflection answer copying with success, empty and failure messages.
- The “feeling vs reaction” exercise should support keyboard input and have a static fallback.

### Optional / later interactions

- Back-to-top control, shown only after meaningful scrolling.
- A small “On this page” mobile disclosure.
- Random reflection question (V2).
- Local favourites or saved exercises (V2; requires explicit user-facing storage explanation and clear delete/reset controls).

### Motion rules

- Use short transitions for hover, focus and disclosure affordances.
- Avoid animated section entrances, parallax, auto-scrolling and decorative looping motion.
- Respect `prefers-reduced-motion: reduce`.
- Do not animate height in a way that causes focus loss or layout jumps.

---

## 9. Accessibility and content safety requirements

- Target WCAG 2.2 AA.
- Use semantic landmarks and one clear H1.
- Maintain a logical H2/H3 hierarchy.
- Keep the skip link and make it visible on focus.
- Ensure visible `:focus-visible` states on links, buttons, form controls and disclosures.
- Every input must have a persistent label; placeholder text is not a label.
- Announce copy success/failure and filter result counts with appropriate live regions.
- Maintain sufficient text and non-text contrast; test all states, including muted text and disabled controls.
- Do not rely on color alone for selected, warning or error states.
- Keep the content meaningful without JavaScript.
- Do not autoplay audio/video or introduce motion that cannot be paused.
- Keep safety and crisis-support messaging visible and easy to find.
- Do not recommend joint communication exercises where coercive control or abuse could make them unsafe.
- Do not add analytics, tracking scripts or external services as part of the visual redesign.

---

## 10. Implementation guidance for the existing repository

Preserve the current lightweight architecture and project conventions.

### Existing files to review/update

- `assets/css/variables.css` — replace the light-theme variables with the dark design tokens and add typography, spacing, width and surface tokens.
- `assets/css/main.css` — implement the visual system, responsive layout, navigation, hero, section headers, cards, exercises, resources, forms and states. Consider splitting by component only if the stylesheet grows substantially.
- `assets/css/reset.css` — retain a small reset; add only necessary foundation rules.
- `index.html` — update the header/navigation structure and semantic metadata while preserving the static entry point and skip link.
- `src/sections/01-home.html` — refine hero hierarchy and move secondary content into clearer positions.
- `src/sections/02-understanding.json` through `11-imprint.html` — add only the structural classes/hooks required for the new component system; preserve content and IDs.
- `assets/js/exercises.js` — update only where needed for the redesigned filter, menu, active nav and status behaviour.
- `scripts/build.mjs` and `scripts/render-content.mjs` — avoid unnecessary changes; preserve build-time generation and static output.

### Code and architecture constraints

- Continue using semantic HTML5, vanilla CSS and vanilla JavaScript.
- Do not introduce React, Tailwind, Bootstrap, jQuery or another UI framework.
- Do not add external fonts, CDNs, icon libraries or npm packages without explicit approval.
- Use CSS custom properties for colors, spacing, typography, widths and radii.
- Use relative asset paths compatible with the GitHub Pages project subpath.
- Keep source files focused and at or below the repository's 500-line guideline; split focused stylesheets if necessary.
- Do not rewrite user-facing Hungarian content as part of the visual task without approval.
- Do not delete assets or perform Git write operations automatically.

---

## 11. Prioritized implementation task list

### P0 — Foundation and visual system

- [ ] **P0.1 — Define the dark design tokens.** Update `variables.css` with the dark palette, typography, spacing, border, surface, content-width and radius tokens.
  - Acceptance: no old light-theme variables remain in active components; text, links, controls and cards use tokens rather than hard-coded colors.
- [ ] **P0.2 — Add a deliberate type scale.** Define styles for H1–H4, body, lead, small metadata, labels and helper text.
  - Acceptance: headings are clearly distinguishable; body copy remains readable at mobile and desktop widths; long-form text is limited to a comfortable line length.
- [ ] **P0.3 — Establish page and section containers.** Create reusable classes for wide layout, reading layout, section spacing and section headers.
  - Acceptance: paragraphs, tables, grids and callouts each have appropriate widths; no content is stretched across a large desktop viewport.
- [ ] **P0.4 — Create consistent component primitives.** Style cards, callouts, tags, buttons, form controls, dividers and disclosure elements.
  - Acceptance: every major component uses shared tokens and has default, hover, focus, active, expanded and disabled states where applicable.

### P1 — Navigation and homepage

- [ ] **P1.1 — Redesign the global header.** Add the recommended main navigation destinations and retain both jealousy pathways as prominent links.
  - Acceptance: desktop users can reach all core content sections without returning to the homepage; the support section remains directly accessible.
- [ ] **P1.2 — Improve the mobile navigation.** Use an accessible disclosure or menu button, with clear open/close states.
  - Acceptance: menu is keyboard-operable, closes after destination selection and does not obscure the page after navigation.
- [ ] **P1.3 — Add sticky-header anchor handling.** Apply `scroll-margin-top` and ensure focused/anchored headings are not covered.
  - Acceptance: all global and contextual anchor links land with the target heading visible.
- [ ] **P1.4 — Refine the hero.** Keep the existing headline, simplify the intro area, and create two equal main-path cards plus a distinct quick-support link.
  - Acceptance: both pathways are immediately visible; visitors can identify the intended route without reading the whole introduction.
- [ ] **P1.5 — Reposition supporting homepage material.** Keep the author's lived-experience note, disclaimer and five principles, but reduce their competition with the main CTA.
  - Acceptance: the hero has one clear primary task; supporting context remains findable and understandable.
- [ ] **P1.6 — Add a section index.** Provide a compact “Tartalom” / “Az oldalon” route list.
  - Acceptance: visitors can jump to all major sections; mobile layout remains compact and accessible.

### P2 — Content presentation

- [ ] **P2.1 — Restyle the understanding section.** Use a consistent article pattern, examples, question blocks, callouts and related links.
  - Acceptance: six topics are easy to scan without turning every paragraph into a card.
- [ ] **P2.2 — Restyle the first jealousy pathway.** Present seven steps as a timeline/list and make quick support prominent.
  - Acceptance: the immediate support panel is easy to find; common scenarios are scannable.
- [ ] **P2.3 — Restyle the partner-jealousy pathway.** Match the visual structure of the first path and style the control warning as a visible safety callout.
  - Acceptance: neither pathway feels secondary; the warning is not hidden by default.
- [ ] **P2.4 — Improve the exercise library.** Add clear exercise metadata, consistent expanded content layout and a readable filter state.
  - Acceptance: filters work on desktop and mobile; direct exercise links open the correct card; answers are not lost during filtering.
- [ ] **P2.5 — Improve reflection groups.** Restyle the seven topic disclosures and question lists.
  - Acceptance: groups are visually distinct, easy to open and usable by keyboard.
- [ ] **P2.6 — Improve shared practices.** Present the four shared topics as repeatable practical modules with consent/safety notes.
  - Acceptance: steps, questions and boundaries are visually easy to distinguish.
- [ ] **P2.7 — Improve resource cards.** Add clear resource type, title, author/organization, year, topic tags, summary and external-link styling.
  - Acceptance: readers can identify the kind of resource and its relevance before opening it.
- [ ] **P2.8 — Improve support and footer layout.** Give support information a clear visual route and make footer groups easier to scan.
  - Acceptance: emergency information and support links remain easy to find; privacy, imprint and source-review date are visible.

### P3 — Interaction and accessibility polish

- [ ] **P3.1 — Add active navigation feedback.** Optionally use `IntersectionObserver` to mark the current section.
  - Acceptance: current-section state is announced/represented accessibly; anchor navigation still works without JavaScript.
- [ ] **P3.2 — Review all accordion states.** Ensure summaries are visibly interactive and show clear open/closed indicators.
  - Acceptance: keyboard and touch users can identify and operate every disclosure.
- [ ] **P3.3 — Review exercise filter accessibility.** Ensure selected state, result count and hidden cards are handled correctly.
  - Acceptance: screen-reader users receive filter/result feedback; filtering does not erase field values.
- [ ] **P3.4 — Review copy-answer feedback.** Add or verify live status announcements for copied, empty and failed states.
  - Acceptance: copy outcome is understandable without relying on color or visual animation.
- [ ] **P3.5 — Add reduced-motion support.** Respect `prefers-reduced-motion` and keep transitions subtle.
  - Acceptance: motion-sensitive users can use the whole site without non-essential animation.
- [ ] **P3.6 — Validate contrast.** Run contrast checks for every text/control state in the final palette.
  - Acceptance: normal text meets 4.5:1 and large text meets 3:1; control boundaries and focus indicators remain clearly visible.

### P4 — Final QA and release readiness

- [ ] **P4.1 — Validate the generated static output.** Confirm all JSON content is present in generated HTML and usable without JavaScript.
- [ ] **P4.2 — Test GitHub Pages subpath behaviour.** Validate CSS, JavaScript, images, anchors and external links on the deployed project URL.
- [ ] **P4.3 — Test keyboard navigation.** Tab through the header, menu, links, accordions, filters, fields and copy buttons.
- [ ] **P4.4 — Test responsive widths.** Use the exact test widths in Section 12.
- [ ] **P4.5 — Test browser console and HTML validity.** Resolve console errors and invalid semantics.
- [ ] **P4.6 — Check support links and source metadata.** Preserve the source-review date and confirm that all service information remains current.
- [ ] **P4.7 — Capture before/after screenshots.** Save desktop and mobile screenshots for future design regression checks.

---

## 12. Acceptance criteria and QA matrix

The redesign is complete when all of the following are true:

### Visual QA

- [ ] Dark theme is applied consistently to all sections and native controls.
- [ ] The interface feels calm, editorial and cohesive; it does not rely on neon gradients or heavy visual effects.
- [ ] The hero clearly prioritizes the two main pathways.
- [ ] Long-form content has a consistent type hierarchy and comfortable line length.
- [ ] Exercise, question and resource components have distinct, repeatable patterns.
- [ ] Hover, focus, active and expanded states are visually clear.

### Responsive QA

Test at minimum:

- [ ] 320px
- [ ] 375px
- [ ] 390px
- [ ] 768px
- [ ] 1024px
- [ ] 1440px

At each width:

- [ ] No unintended horizontal scrolling.
- [ ] No text clipping or overlapping.
- [ ] Navigation remains usable.
- [ ] Forms and buttons fit the viewport.
- [ ] Anchor destinations are not hidden by the sticky header.
- [ ] Comparison tables remain readable.

### Functional QA

- [ ] All global navigation links work.
- [ ] All contextual links and exercise deep links work.
- [ ] Mobile navigation opens and closes correctly.
- [ ] Exercise filtering works and does not discard values.
- [ ] Accordions work with keyboard and touch.
- [ ] Copy actions work, and failures have a usable fallback.
- [ ] The page remains readable and navigable without JavaScript.

### Accessibility QA

- [ ] One H1 and a logical heading hierarchy.
- [ ] Skip link works and is visible on focus.
- [ ] All controls have accessible names and visible focus.
- [ ] All forms have labels.
- [ ] Live status messages are announced.
- [ ] Contrast meets WCAG 2.2 AA.
- [ ] Reduced motion is respected.
- [ ] Information is not conveyed by color alone.

### Content and safety QA

- [ ] Hungarian user-facing copy is preserved unless separately approved.
- [ ] The two pathways remain equally prominent.
- [ ] Safety warnings remain visible and direct visitors to appropriate help.
- [ ] Shared exercises are not presented as universally safe in controlling or abusive relationships.
- [ ] Privacy copy accurately describes in-memory answers and clipboard use.
- [ ] Source-review date reflects the actual verification date.

---

## 13. Out of scope for this redesign pass

Do not add these features while implementing the visual refresh unless separately requested:

- User accounts, login or server-side data storage.
- Analytics or third-party tracking.
- External fonts, icon CDNs, UI frameworks or other new dependencies.
- A light theme or theme toggle. The requested V1 direction is dark-only.
- Random question selection, favourites or localStorage persistence.
- A search engine or a multi-page routing system.
- New therapeutic claims, diagnosis language or major content rewrites.

---

## 14. Recommended implementation order

1. Implement the dark tokens and global typography/layout foundation.
2. Build the header, complete navigation, mobile menu and homepage hero.
3. Apply the new chapter and article patterns to the two main jealousy pathways.
4. Restyle the exercise library and its existing interactions.
5. Restyle reflection questions, shared practices, resources and support.
6. Complete accessibility, responsive and functional QA.
7. Deploy a preview and capture desktop/mobile screenshots before final release.

**Do not start by adding decorative visuals.** The most meaningful upgrade will come from navigation, hierarchy, spacing, typography and well-designed reusable components. Once those are in place, small decorative details can be added if they genuinely improve clarity.

---

## 15. Final design recommendation

Treat this website as a **personal, practical field guide for difficult relationship moments**. It should feel calm enough to open when someone is already upset, structured enough to use as a reference, and warm enough to invite honest self-reflection.

The design should consistently communicate three things:

- You are allowed to feel what you feel.
- You can choose how you respond.
- You can look for support without having to solve everything alone.

The dark theme is the visual foundation. The real UX improvement comes from making the next useful step obvious at every point in the page.
