# Design System: CIVICFAULT

## 1. Visual Theme & Atmosphere

A precise public-infrastructure workbench: quiet, evidence-first, compact enough for engineering work, and calm when a scenario fails. Density 6/10, layout variance 5/10, motion 2/10. The signature is the service journey itself: prerequisite edges change state from neutral to reachable or blocked only after a deterministic run.

Audience: public-service engineers and service designers. Primary task: reproduce a completion failure, inspect its prerequisites, then compare a reviewed candidate. The experience should feel accountable and legible, never alarming or theatrical.

## 2. Color Palette & Roles

- **Night Console** (`#0B1220`) — navigation chrome and dark environment frame.
- **Slate Surface** (`#111D30`) — secondary dark structure.
- **Paper Canvas** (`#F5F7FA`) — primary workspace background.
- **Clean Surface** (`#FFFFFF`) — work areas and dialogs.
- **Ink** (`#142033`) — primary reading text; avoid pure black.
- **Muted Slate** (`#64748B`) — supporting text and metadata.
- **Structure Line** (`#E5E9EF`) — subtle separation.
- **Civic Teal** (`#0D9488`) — the single action accent and focused/active state.
- **Reachable Green** (`#16A34A`) — completed prerequisite state.
- **Blocked Red** (`#EF4444`) — inaccessible prerequisite state.
- **Review Amber** (`#F59E0B`) — unresolved or analyst-review state.

Teal is the only brand accent. Green, red, and amber are semantic states and always pair with labels or icons.

## 3. Typography Rules

- **Display and interface headings:** Manrope, controlled scale, compact tracking, weight-led hierarchy.
- **Body:** DM Sans, relaxed leading, 65-character measure for explanatory text.
- **Mono:** system monospace for IDs and structured evidence only.
- **Numbers:** tabular figures in benchmark comparisons.
- **Banned:** pure black, decorative serif in the workbench, neon accents, gradient headline text.

## 4. Component Stylings

- **Buttons:** one filled teal primary style, white secondary style, clear hover and focus-visible states, tactile pressed state.
- **Panels:** white surfaces with low-contrast borders; use a panel only to group related work.
- **Inputs:** label above, helper or error beneath, visible focus ring, native keyboard behavior.
- **Loading:** status text and skeletons that preserve the final geometry; no fabricated AI activity.
- **Empty states:** explain which simulation action creates evidence.
- **Errors:** inline, specific, recoverable; never hide validation details in a toast alone.
- **Graph nodes:** teal means reached, red means blocked, neutral means unevaluated, with text labels in every state.

## 5. Layout Principles

Use a centered workspace capped near 1600px. Desktop simulation gives the graph the widest column, with scenario controls and evidence beside it. At widths below 768px, stack the profile, graph, and findings in task order; keep the graph internally scrollable while preventing page-level horizontal overflow. Keep controls at least 40px high on touch layouts and target 44px where space allows.

## 6. Motion & Interaction

Motion is functional and restrained. Use short opacity and transform changes for feedback; keep results visible without animation. Honor `prefers-reduced-motion`. Never animate graph geometry to imply progress or model activity.

## 7. Anti-Patterns (Banned)

- No fake usage metrics, endorsements, quotes, or user counts.
- No real citizen records or live government connections.
- No invented AI calls or hidden automatic workflow changes.
- No emoji icons, purple-blue neon gradients, glow effects, or faux terminal activity.
- No unreadable tiny labels as the only source of meaning.
- No page-level horizontal scrolling on mobile.
- No copy that claims production readiness, policy correctness, or real-world impact from synthetic tests.
