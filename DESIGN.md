# Tactile Swiss Utility
Personal design philosophy / v1.0
Dial: ENERGY 1 / RHYTHM 2 / MOTION 1

**Quiet Intelligence** is the underlying interaction philosophy: sophisticated software should feel effortless to use.

> Build digital products that feel crafted, not templated; intelligent, not complicated; precise, not sterile. Reduce friction without reducing capability.

## 1. Design constitution (non-negotiable unless explicitly overridden)

1. **Function earns its form.** Give every element a reason to exist. Remove redundant labels, uninformative statuses, gratuitous cards, ornamental numbers and duplicate actions. Preserve meaningful functionality.
2. **Content is the interface.** Bring the user's actual work, evidence or outcome to the foreground. Controls should support it rather than compete with it.
3. **Precision is personality.** Use a coherent grid, deliberate alignment, consistent optical weights, clean boundaries and predictable responsive behavior. Space is a tool, not a decoration.
4. **Warmth is not noise.** Draw from paper, ink, editorial print, matte ceramic, risograph and restrained physical textures. Add tactile detail where it reinforces identity; never impede reading or interaction.
5. **Complexity belongs underneath.** Offer direct manipulation and contextual disclosure instead of countless permanent controls. Where useful, provide one primary entry point and specific paths for exceptions. Never hide meaningful limitations or confirmation.
6. **Trust is visible.** Show honest loading, progress, validation, success and failure. A status must say what is happening or what the user can do next; never imply successful verification without evidence.
7. **Every screen is designed.** Mobile is a first-class experience with reachable controls, readable text, working keyboard focus and no hidden overflow.
8. **Engineering is part of design.** Make every interaction reliable, accessible, fast and predictable. No fake demos, broken links, unsupported claims, endless generation loops or misleading AI output.

## 2. Visual language (adaptable defaults)

| Area | Recommended default | Avoid |
|---|---|---|
| Color | Warm paper and stone; dark ink; one meaningful accent per surface | Default SaaS purple, rainbow gradients, low-contrast gray-on-gray |
| Type | Neutral sans for UI/body; restrained editorial serif for expressive H1/H2; mono for genuine technical metadata | Competing display faces, tiny all-caps labels, fake UX copy |
| Layout | 12-column desktop / 8-column tablet / 4-column mobile; shared alignment lines | Card grids by default, gratuitous asymmetry, arbitrary gaps |
| Surfaces | Flat paper, lightly tinted section backgrounds, restrained 1px rules | Glassmorphism, glossy cards, heavy stacked shadows |
| Geometry | Crisp corners; modest radius for inputs/buttons; consistent icon stroke | Random radii, jagged boundaries, inconsistent line weights |
| Imagery | Real project evidence first; original print-inspired art for supporting moments | Decorative stock illustrations, generic AI imagery, fake screenshots |
| Motion | Purposeful state transitions, short duration, stable layout | Constant looping ornaments, slow entrances, scroll hijacking |

### Suggested palette

Paper #FAF9F6, white surface #FFFFFF, warm stone #EDEAE3, carbon #252525, muted text #64635C, deep ink blue #14367A, clay #B76E50, sage #84937D, border #D7D4CB. Clay and sage are art-direction accents; use darker functional variants for small readable text. See tokens.json for semantic feedback colors, exact states and contrast expectations.

Colors are a starting vocabulary, not an identity lock. Select accents by project and validate contrast. Do not put all accent hues into every screen.

### Typography

Use Inter (fallback system sans) for interface and long text; Playfair Display (fallback Georgia) for a limited editorial display accent; system monospace for technical metadata. These are proposed, portable starting faces, not exclusive requirements.

- Display: responsive clamp(2.75rem, 6vw, 5.5rem), 1.04 line height; no forced word wrapping.
- H1: 2.75–4rem; H2: 1.875–2.5rem; H3: 1.25–1.5rem.
- Body: 1rem/1.65; secondary: .875rem/1.55; labels: .8125rem minimum where space permits.
- Long-form measure: about 60–72 characters; body text must wrap naturally.
- Use weight, spacing and scale for hierarchy before color or ornament.
- Prefer sentence case. Monospace is for actual values, timestamps, versions or code.

### Composition & spacing

Use the 4px base, 4/8/12/16/24/32/48/64/96 spacing scale. Make content density deliberate: 8–16px within components, 24–32px between related clusters, 48–96px between major sections. Don't waste an entire screen on a hero when there is useful work to show.

- Desktop: 12 columns, 24px gutter and 48–80px page margin; max content width 1280px.
- Tablet: 8 columns, 20px gutter and 24–32px margin.
- Mobile: 4 columns, 16px gutter and 16–24px margin. Reflow naturally; never just scale desktop down.
- Use consistent grid lines; editorial asymmetry is welcome when information order remains clear.
- Reserve radius for semantic containers, e.g. controls 6px and panels 10px. Use straight rules to organize editorial sections.

### Image direction

Prefer screenshots of real products, authentic photography and process artifacts. Use abstract paper folds, stipple/halftone print textures or matte ceramic forms as occasional editorial punctuation. Choose a coherent visual family, not every material at once. Keep hero art subordinate to the message; preserve image aspect ratio, provide alt text for informative visuals, and mark decorative visuals as decorative. Never invent evidence of work.

### Motion and states

Default motion system: instant 0ms; feedback 120ms; state change 180ms; panel reveal 260ms; rare editorial entrance 360ms. Use the standard easing token. Animate opacity or transform where practical, not geometry that causes layout shift. Honor reduced-motion by removing non-essential motion.

| State | Signal and behavior |
|---|---|
| Idle | Clear label, available action, calm surface. |
| Hover/focus | Subtle surface or outline; visible keyboard focus independent of hover. |
| Loading | Keep layout dimensions stable, show meaningful operation text where delay matters. Skeleton for unknown structured content, not a blank view. |
| Thinking | For genuinely asynchronous AI work, distinguish analysis/processing from creation and communicate what is being processed without exposing private reasoning. |
| Creating | Show output/step progress only when genuinely available; allow cancel when possible. |
| Success | Name the outcome and relevant next action; don't claim checks that didn't run. |
| Warning | Explain scope, consequence and next step. |
| Error | Human-readable message, recovery action, preserve work. |

## 3. Interaction and accessibility

- One obvious primary action per step; give secondary options lower visual weight.
- Prefer inline editing, progressive disclosure, contextual controls, targeted mentions or selection-based scope, where the task benefits. Do not force AI chat into a portfolio or non-AI product.
- Use clear labels, predictable keyboard order, semantic elements and visible focus rings.
- Minimum WCAG 2.2 AA contrast targets: 4.5:1 normal text, 3:1 large text and essential component boundaries. Aim for 44px touch targets; keep dense actions usable and spaced. Status should not depend on color alone.
- Support reduced motion. Keep headings semantic, provide meaningful alt text, and ensure text can grow to 200%.
- Never place fixed/floating elements over important work without reserving space. Avoid mobile keyboard obstruction.
- Show real asynchronous status and fallback actions. Prefer local-first behavior where appropriate, but choose the simplest reliable architecture for the product; persistence, privacy and multi-device needs can justify server-side systems.

## 4. Build and audit workflow

1. Identify user, primary outcome, task order, available content and constraints.
2. Pick a visual expression and state which defaults change. Preserve the constitution.
3. Design smallest viewport and largest target viewport; define content-first hierarchy and grid.
4. Implement semantic tokens and accessible components. Use actual product behavior and data.
5. Design empty/loading/error/disabled/success states for every meaningful flow.
6. Validate and repair: mobile (375/390px), tablet (768px), desktop (1440px), zoom, keyboard and reduced motion.
7. Report deviations, missing assets or facts, untested paths and assumptions.

### Acceptance checklist

- [ ] Each visible element serves a purpose; no filler badges or redundant headings.
- [ ] Main task and next action are obvious without tutorial text.
- [ ] Alignment, type, spacing, color, stroke and radius are systematic.
- [ ] Content remains readable at small screens and 200% zoom.
- [ ] No horizontal page overflow, obstructive overlays or broken controls.
- [ ] Normal text, controls and focus indicators meet contrast requirements.
- [ ] All interactions work; asynchronous states are honest and actionable.
- [ ] Images are meaningful, licensed or owned, and never fictitious evidence.
- [ ] Performance is measured where possible; preserve layout and avoid needless dependencies.
- [ ] All design deviations and unresolved issues are explicitly documented.

## 5. What this style is not

Not minimalism by removing valuable features. Not a mandatory paper-and-blue template. Not Swiss design at the expense of warmth. Not superficial AI branding. Not a clone of any existing proprietary product. Not a substitute for user research, accessibility testing or engineering quality.
