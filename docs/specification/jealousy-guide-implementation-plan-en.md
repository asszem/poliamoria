# Jealousy Guide — Website Implementation Plan

**Document type:** Implementation plan and content-mapping specification  
**Target platform:** GitHub Pages  
**V1 website language:** Hungarian (`lang="hu"`)  
**Devices:** Mobile and desktop  
**Technology:** Static HTML, CSS and vanilla JavaScript, with a dependency-free Node.js build step

> **Language note:** This is the English implementation plan. The public-facing website in V1 remains Hungarian. Use the approved Hungarian wording in the content specification for all visitor-facing text unless the site owner explicitly approves a change.

## Review summary

The plan is a strong basis for implementation. It defines the audience, content hierarchy, both sides of the jealousy experience, the exercise library, privacy constraints, and meaningful acceptance criteria. The content specification and structure plan are broadly aligned.

The following refinements should be incorporated before or during implementation:

1. **Generate the full page at build time.** The Node.js script should read the HTML fragments and JSON content files and render them into the final `index.html`. Do not rely on browser-side `fetch()` calls to load essential exercises, questions, or resources. This keeps all core content available when JavaScript is disabled and avoids a mismatch between the static-content requirement and the use of JSON data files.
2. **Choose one GitHub Pages publishing target.** For a custom Node.js build, the clearest option is a GitHub Actions workflow that builds the site and deploys the generated `dist/` directory. Alternatively, publish a prebuilt `/docs` directory from a branch. Do not leave the output directory and publishing method undecided. GitHub documents both branch-based publishing and custom Actions deployment; it recommends Actions when a custom build process is needed ([GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)).
3. **Treat privacy claims precisely.** The site should not submit reflection answers, save them in browser storage, or include analytics or tracking scripts. The copy button deliberately transfers selected answers to the user's clipboard. Explain that clearly. Avoid claiming that the hosting platform itself collects no technical request data; the intended guarantee is that the website does not transmit or persist the content entered into exercises.
4. **Set a precise accessibility target.** Use WCAG 2.2 Level AA as the target, and test keyboard access, visible focus, labels, contrast, reduced motion, and reflow at 320 CSS pixels. WCAG 2.2 includes the reflow requirement at 320 CSS pixels and keyboard-operable functionality ([W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow)).
5. **Keep the safety distinction visible.** A partner's jealousy can be acknowledged without accepting monitoring, intimidation, isolation, coercion, or restrictions. Where controlling or abusive behaviour may be present, do not recommend joint exercises as the default next step; make the external-help route prominent.
6. **Label support services by eligibility.** NANE and other services may have specific target groups, operating hours, or service scopes. Verify those details on each provider's official site before launch. Do not present a service for a specific group as a universal hotline.
7. **Keep the distinction between jealousy and envy appropriately qualified.** Present it as a practical way to explore the experience, not as a universal or diagnostic definition. The content specification already makes this qualification; retain it in the implementation.
8. **Make direct links robust.** Give the quick-support block and every exercise card stable IDs. When a filtered exercise is opened through a direct URL hash, the script must reveal the card and adjust the filter rather than leaving the visitor at a hidden target.
9. **Keep one source of truth for each piece of content.** Use HTML fragments for authored explanatory prose and JSON for repeated structured records such as exercises, reflection questions, and resources. Do not maintain the same wording independently in multiple files.
10. **Protect sensitive content from accidental publication.** GitHub Pages sites are publicly accessible, even when the repository itself is private on eligible plans. Never place private drafts, credentials, personal exercise responses, or unpublished contact details in the published output ([GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)).

The current content inventory is internally consistent: the reflection section contains 27 questions across seven groups; the exercise library contains ten exercises; the resource collection starts with ten records; and the joint-relationship section contains four themes. Preserve these counts unless the content owner approves a change.

---

## Project overview

V1 will be a Hungarian, single-page guide with anchor-based navigation, hosted on GitHub Pages. The homepage will offer two equally prominent paths: one for visitors who are experiencing jealousy and one for visitors whose partner feels jealous about their connections with other people. Both paths should link directly to relevant exercises and to further support.

Project reference documents:

- [Structural plan](feltekenyseg-weboldal-strukturaterv.md) — sitemap, navigation, responsive layout, and technical direction.
- [Content specification](feltekenyseg-weboldal-tartalmi-specifikacio.md) — visitor-facing copy, examples, exercises, questions, resource cards, and editorial principles.
- [Project instructions](../../AGENTS.md) — repository structure, coding conventions, and validation requirements. Confirm that this relative path resolves from the implementation plan's actual location.

The content specification is the source of truth for visitor-facing Hungarian copy. Where the structural plan contains an alternative wording, use the content specification's:

- main headline;
- longer subtitle;
- featured statement;
- primary button wording for **“A partnerem féltékeny”** (“My partner feels jealous”);
- **“Felfedezni”** (“Explore”) card title.

Prepare any proposed edits to approved copy, and any missing public-facing text, for editorial approval before changing it.

## 1. Sitemap and content mapping

| Section and anchor | Content source and implementation |
|---|---|
| **Home — `#home`** | Content specification sections 0.5 and 1.1–1.5. Include the headline, subtitle, two primary links, featured statement, four navigation cards, the creator's perspective, and the five guiding principles. The three short recommendations from the structural plan should link to the quick-support guide, the partner-facing guide, and the reflection questions. |
| **Understanding jealousy — `#understanding`** | Sections 2.1–2.6. Render all six topic blocks with their explanations, examples, questions, and highlighted statements. Link to related exercises: for example, link from jealousy as a signal to **“Beneath the Surface”** and from envy to **“Turn Envy into a Clue About Your Desires.”** Include the feeling-versus-response sorting activity and the **“What Would I Like for Myself?”** mini-exercise. |
| **When I feel jealous — `#when-i-am-jealous`** | Sections 3.1–3.4. Include the introduction, seven numbered steps, five common situations, and the six-step quick-support guide. Give the quick-support block its own `#quick-support` anchor and a clearly visible link near the beginning of this guide. Link to **“Facts and Stories”** and **“Emotional First Aid.”** |
| **When my partner feels jealous — `#when-partner-is-jealous`** | Sections 4.1–4.5. Include the introduction, six steps, communication examples, and the two lists describing what a person can and cannot commit to. Present warning signs of controlling behaviour in a separate, visible-by-default block, with direct links to further support and the relevant sources. |
| **Exercises — `#exercises`** | Sections 5.1–5.11, with the safety framing from section 0.5 applied where relevant. After the introductory text, show ten expandable exercise cards with category filters. Include copy functionality for exercises with text fields. V1 should contain all ten specified exercises, ensuring that every category and both main visitor paths have relevant activities. |
| **Reflection questions — `#reflection`** | Sections 6.1–6.7. Include all 27 questions in the original seven topic groups. Questions should be readable without requiring interaction or completion. |
| **Shared relationship rituals and conversations — `#together`** | Sections 7.1–7.4. Include the weekly check-in, reconnection rituals, the shared map of safety and autonomy, and agreement reviews. Make voluntariness and the ability to revisit agreements explicit. Link to exercises 8 and 9 in the exercise library for the two detailed activities. |
| **Resources — `#resources`** | Sections 8.1–8.3. Include the ten initial Hungarian-language resource records. Each card should show the author or organisation, type, year or date where known, summary, topic tags, classification, and external link. Add references alongside relevant educational claims according to the source mappings in the content specification. |
| **Further support — `#support`** | Sections 9.1–9.3. Include the full introductory and safety text, verified support options, and information for immediate danger. Link to this section from the main navigation, the controlling-behaviour warning block, and the footer. |
| **About, imprint, and privacy — `#about`, `#imprint`, `#privacy`** | Sections 10.1–10.2 and 11.3. Include the approved creator introduction, compact navigation, a link to the site's principles, resources, further support, imprint, privacy note, and the date of the most recent actual source review. The creator must approve the contact and imprint details before publication. |

The two primary homepage buttons must link directly to the two main guides. The four navigation cards should link as follows:

- **Understand** → the explanatory section;
- **Find ways to cope** → the exercise library;
- **Connect** → shared relationship rituals and conversations;
- **Explore** → the reflection questions.

### Exercise card inventory

| Content item and title | Filter category | Presentation |
|---|---|---|
| **5.2 Facts and Stories** | Self-awareness | Six visibly labelled text fields using the original prompts, a copy button, and a closing reflection. |
| **5.3 Beneath the Surface** | Self-awareness | Six steps, selectable emotions, and two closing questions. |
| **5.4 What Am I Really Afraid Of?** | Self-awareness | Five optional sentence-completion prompts and a closing reflection. |
| **5.5 Turn Envy into a Clue About Your Desires** | Self-awareness | Four steps and a closing question; link directly from section 2.4. |
| **5.6 Emotional First Aid** | Calming and grounding | Six steps and a clearly visible note explaining when to stop the exercise. Keep the shorter quick-support block in section 3.4 separately available. |
| **5.7 A Compassionate Inner Dialogue** | Calming and grounding; self-awareness | Introduction and four optional sentence starters. Show it under both filter categories. |
| **5.8 Request or Demand?** | Communication | Reframing example, four labelled fields, copy button, and a closing reminder that the other person may say no. |
| **5.9 Relationship Check-in** | Relationship rituals | Conversation framework, six questions, and a shared commitment. |
| **5.10 Designing a Reassuring Ritual** | Relationship rituals | Five-question planning sheet and text explaining the limits of rituals. |
| **5.11 When My Partner Is Jealous** | Communication | Six sentence prompts and three reflection questions; link directly from the partner-facing guide. |

Use the duration, format, purpose, and materials specified for each exercise wherever those details are provided. Sentence-completion prompts and planning sheets implemented as text fields should use the same copy behaviour as the two exercises explicitly marked as forms. Give every exercise card a stable ID so it can be opened directly from another section or from a copied URL.

## 2. Technical architecture

- The published entry point is `index.html`, with `<html lang="hu">`. The complete Hungarian page content must be present in the generated HTML. Use semantic HTML for the header, navigation, main content sections, and footer. Use one page-level `<h1>` and a consistent heading hierarchy.
- Keep maintainable source content in section-level HTML fragments and separate JSON files for structured exercise, question, and resource data. A dependency-free Node.js build script should assemble these sources into the final static site directory. **The build must render the JSON records into HTML at build time; essential content must not depend on client-side JSON fetching.** Treat the generated HTML as a build artifact and apply the 500-line guideline to editable source files, not to generated output. Split long JSON data by topic when useful.
- Decide on and document one output directory. Recommended: build to `dist/` and deploy that directory with GitHub Actions. If the repository already has a `/docs` publishing convention, use that instead and update the instructions accordingly.
- Shared CSS should live in `assets/css/reset.css`, `assets/css/variables.css`, and `assets/css/main.css`. Review existing variables and utility classes before adding new ones. Use `:root` custom properties, fluid typography, CSS Grid, and Flexbox. System fonts are sufficient for the required content.
- Browser-side behaviour should be implemented in separate, deferred vanilla JavaScript modules under `assets/js/`. Use relative asset paths so the site works under a GitHub Pages project subpath as well as when opening a direct anchor URL. Avoid root-relative paths such as `/assets/...` unless a tested base-path strategy is in place.
- On mobile, stack sections and use single-column cards. On larger screens, constrain reading width and use two- or three-column card grids where they improve scanning. Body text should be at least 16 px. Tables and comparison examples must remain usable on narrow screens; use responsive card layouts or controlled horizontal scrolling only where genuinely necessary.
- Store any required images as optimized files under `assets/images/`, provide meaningful alternative text, and lazy-load images that are initially off-screen. Adding a CDN, external font, or new npm dependency requires prior approval.
- Keep the implementation progressively enhanced: the generated page should remain readable and navigable if JavaScript fails or is disabled. JavaScript should improve filtering, copying, and other optional interactions rather than provide the only route to core content.

## 3. Interactions and privacy

| Feature | V1 behaviour and verification |
|---|---|
| **Navigation** | Use ordinary anchor links. Implement the mobile menu with a native disclosure control; keep desktop navigation directly visible. Include a skip-to-content link. Ensure anchor targets are not hidden behind a sticky header. Test keyboard operation, direct hash URLs, browser back/forward navigation, and menu state. |
| **Expandable content** | Use native `details` and `summary` elements for exercises and question groups. An exercise hash should target its visible card. When JavaScript is enabled, opening a direct card URL should expand the card and adjust the category filter if the current filter would otherwise hide it. |
| **Exercise filtering** | Provide **All** and the four categories using native controls with a clearly visible selected state. Filtering must not clear entered text. Expose the result count to assistive technology. With JavaScript disabled, every exercise must remain available. Filtering resources is optional. |
| **Feeling versus response** | Allow visitors to sort the four example pairs from section 2.3 into the two categories using keyboard-operable native controls. Keep the original comparison table available as an expandable, non-interactive alternative. Do not add scoring or diagnostic feedback. |
| **Reflection fields and copying** | Use optional fields with visible labels. The **Copy my answers** button should copy only the filled responses from the exercise associated with that button, together with the corresponding question labels. Show separate Hungarian feedback for success, empty fields, and copy failure. If clipboard access is unavailable, provide a selectable text fallback. Copying must only happen after an explicit user action. |
| **Data handling** | No registration, form submission, transmission of exercise answers, analytics, tracking scripts, or automatic browser storage. Do not place answers in URLs or application logs. Display a short Hungarian notice before exercises explaining that answers may be lost when the page is closed or refreshed. Explain that using the copy button places the selected text on the device clipboard. Test with sample answers and inspect network requests and browser storage. Do not claim that the hosting provider collects no technical request metadata. |

Additional privacy and safety details:

- Do not use a form `action` or any endpoint for reflective answers.
- Keep answers in page memory only. Do not use `localStorage`, `sessionStorage`, IndexedDB, cookies, or service-worker caching for user-entered responses in V1.
- Consider a **Clear my answers** control for each form, especially on shared devices.
- Do not auto-copy, auto-download, or automatically clear text while a visitor is typing.
- Make it clear that copied text is now outside the page and may be available through the operating system's clipboard history or sync features, depending on the device.
- If a visitor may be experiencing coercive control or abuse, make the further-support route available without requiring them to complete a partner exercise or disclose their situation.

## 4. Implementation sequence

1. **Page skeleton and navigation.** Create the main sections with the IDs listed above, the two homepage routes, the quick-support block, and links to further help. Implement the build script and test the generated site under the actual GitHub Pages project path.
2. **Content and resources.** Integrate the approved Hungarian copy: the four navigation cards, six explanatory blocks, both guides, ten exercises, seven reflection-question groups, and four shared relationship themes. Add the ten initial resource records with their approved summaries and section mappings. Flag missing examples, card fields, and imprint details for editorial approval in the working files.
3. **Responsive layout and interactions.** Build the cards, exercise filter, reflection fields, and copy behaviour. Test mobile first, especially the two main routes, readability of quick support, and how easily visitors can find further help.
4. **Pre-release content and technical review.** Verify every factual claim against its cited source. Check external links and the current availability, audience, and operating hours of support services on their official websites. Obtain the approved PATENT link directly from the organisation's website. The footer date must reflect the actual review date. Prepare the release only after the imprint and contact details have been approved. Obtain explicit approval before any Git write operation.

Do not replace any of the examples already included in the V1 specification with newly written examples. Where the structural plan requests an example or question for a topic but the content specification does not provide one, first link to an existing related exercise. Treat any new public-facing wording as a separate editorial decision.

V2 may include the random reflection question, locally saved favourites with a deletion option, printable worksheets, search, additional exercises, and an expanded collection of Hungarian-language resources on polyamory and consensual non-monogamy. The print-specific acceptance check in the content specification becomes mandatory when the dedicated print feature is released. V1 uses copying as its answer-export mechanism.

## 5. V1 acceptance criteria

- [ ] The homepage, both main guides, all ten exercises, the complete reflection-question collection, all four shared-relationship themes, and the verified starter resources are available. Both main routes can be opened with one click.
- [ ] Hungarian copy, examples, and questions follow the content specification. Personal experience, professional background, and help-seeking information are clearly distinguished. The warning about controlling behaviour and the link to further support are visible by default.
- [ ] HTML is valid and the browser console has no errors. Every internal anchor, asset, and external link works under the GitHub Pages project subpath.
- [ ] At viewport widths of 320, 375, 768, and at least 1440 CSS pixels, there is no unintended horizontal scrolling. Content, forms, examples, and navigation remain usable at increased zoom.
- [ ] The entire site can be operated with a keyboard. Focus is visible; form fields have labels; copy-status messages are announced to assistive technology; colour is never the only way information is conveyed; contrast meets WCAG 2.2 AA; and motion respects `prefers-reduced-motion`.
- [ ] All content remains readable and navigable without JavaScript. With JavaScript enabled, category filtering, direct exercise-card opening, and successful, empty, and denied clipboard-copy cases are tested.
- [ ] Test answers do not appear in network requests or browser storage. Approved imprint details, the privacy notice, and the date of the latest source review are visible.
- [ ] The quick-support anchor opens the correct section even when reached from a direct URL. Deep links to filtered exercise cards also reveal the relevant card.
- [ ] The further-support links identify each service's intended audience and have been checked immediately before publication.

---

## Additional review recommendations

These are recommendations arising from the review, rather than translations of additional requirements in the original plan.

### A. Resolve the build and publishing model before coding

The current plan describes HTML fragments, JSON records, a Node.js build script, and a published `index.html`, but it does not explicitly name the output directory or the deployment workflow. Decide whether the generated site will be deployed from `dist/` through GitHub Actions or committed to `/docs` and published from a branch. For a build step that assembles multiple files, the Actions route is likely to be the cleaner choice. Keep the workflow simple and dependency-free unless the project has an existing build convention.

### B. Use a single source of truth for content

A practical division is:

- HTML fragments: authored long-form prose, safety messages, page structure, and editorially sensitive wording;
- JSON: exercise metadata and steps, reflection-question groups, resource-card metadata;
- build script: combines both into a complete static page.

Avoid keeping the same visitor-facing sentence in both HTML and JSON. This prevents inconsistent edits and makes content review easier.

### C. Keep the two visitor paths equally prominent

The site's defining feature is the equal treatment of both situations. Preserve the two main entry points in the homepage hero and in the mobile navigation or first navigation level. Do not bury **“When my partner feels jealous”** under a generic communication section.

### D. Make the quick-support block genuinely quick

The seven-step guide is useful for reflection, but a person in an intense moment may not be ready to read it. Keep the six-step `#quick-support` block short, visually distinct, and reachable from the top of the guide. It should not require filling out a form or expanding several nested panels.

### E. Distinguish support information from general relationship guidance

The content is intended for people in different relationship structures and circumstances. Support services may have narrower eligibility than the website's audience. Add a short audience label to every service card, verify current hours and contact methods, and include the 112 emergency instruction for immediate danger. Do not imply that a helpline designed for a particular group can serve everyone.

### F. Add a modest content-maintenance process

Keep a `last-reviewed` date for each source record or, at minimum, for the full resource list. Before publication and on a regular review cycle:

- open every source link;
- confirm the title, author or organisation, publication date, and summary;
- check whether the source still supports the claim linked to it;
- verify service eligibility, hours, and contact details;
- record the date of review.

A visible site-wide review date is useful, but it should not substitute for checking each source.

### G. Test the actual accessibility outcomes

The current checklist is good. Strengthen it by checking:

- WCAG 2.2 AA rather than an unspecified WCAG AA target;
- 320 CSS-pixel reflow and 200%–400% zoom, including forms and card filters;
- keyboard operation and focus order, including the mobile disclosure menu and filter controls;
- live announcements for filter result counts and copy feedback;
- native heading, landmark, label, and disclosure semantics;
- contrast for text, controls, focus indicators, and selected states.

Automated accessibility checks can help, but they do not replace a keyboard and screen-reader pass.

### H. Avoid implying that jealousy is always an internal issue

Keep the distinction between emotional self-understanding and real relationship problems. The jealousy guide should allow for the possibility that a commitment was broken, a need is repeatedly dismissed, or a relationship has become unsafe. In these cases, self-regulation alone is not the appropriate answer. The current content specification already includes this nuance; preserve it in the interface and avoid presenting the seven steps as a universal solution.

### I. Make exercise participation optional and safe

For exercises involving painful memories, shame, or strong physical reactions:

- say that visitors may skip any prompt or stop at any point;
- avoid scores, labels, diagnoses, and automated interpretations;
- let users read the instructions before entering anything;
- keep further-support information easy to find;
- do not recommend joint exercises where coercion, intimidation, or abuse may be present.

### J. Decide how the creator and imprint will be represented

The content specification needs approved creator details and imprint information. Keep placeholders out of the public release. The creator introduction should clearly describe the site as an experience-based educational resource, not a professional psychological service. Avoid adding personal contact information unless the creator explicitly wants it published.

### K. Keep V1 deliberately small in behaviour, not in useful content

The current scope is substantial because it includes ten exercises and a full resource library. Avoid adding favourites, local persistence, search, or random prompts before the core navigation, copy workflow, accessibility, privacy, and content review have passed acceptance testing. V1 will already be useful without those enhancements.

---

## Final implementation principle

Build a calm, accessible, privacy-conscious static guide that helps visitors find the part relevant to their current situation. The two main paths must remain equally visible. The content should invite curiosity and responsibility without shaming the feeling itself, and it should make clear that understanding jealousy does not require accepting controlling behaviour or minimising pain.
