# Design contract

All colour, radius and font values come from tokens in `apps/web/src/app/globals.css`. Components use the Tailwind token classes (`bg-pane`, `text-muted-foreground`, `rounded-pane`, ...), never raw colours.

## Palette: Sand & Olive (light and dark)

One brand palette for both themes. Roles are the same in light and dark and each keeps its own colour, 13 distinct role colours per theme (`canvas`, `pane`, `divider`, `input-border`, `ink`, `ink-muted`, `fill`, `fill-hover`, `fill-active`, `focus`, `avatar`, `tint`, `tint-border`); the contrast test asserts this.

| Role                                                      | Light                 | Dark                  |
| --------------------------------------------------------- | --------------------- | --------------------- |
| canvas (page, inputs, thread)                             | `#f7f6ef`             | `#141711`             |
| pane (cards, lists, nav, received bubble, toast)          | `#ffffff`             | `#2a2e23`             |
| divider                                                   | `#e3e1da`             | `#3a3d35`             |
| idle input border                                         | `#8f8e85`             | `#72776b`             |
| text / muted text                                         | `#22261c` / `#64695c` | `#eef0e7` / `#c1c3b5` |
| fill (buttons, active nav tile), also link text           | `#414638`             | `#c6cab6`             |
| fill hover / active                                       | `#373b2e` / `#2d3124` | `#d3d7c2` / `#babda9` |
| ink on fill                                               | `#ffffff`             | `#0f1007`             |
| focus ring, unread pill                                   | `#6b7456`             | `#818b6c`             |
| avatar                                                    | `#a9ae8c`             | `#9da281`             |
| soft tint (sent bubble, selected row, hover) / its border | `#e8e6d8` / `#d0d4be` | `#4e5240` / `#616653` |

Rules:

- Two surfaces in both themes: `canvas` and `pane`. Dark mode is not a single flat colour.
- Soft tint is built the same way in both themes (olive mixed into the surface). Sent bubbles and selected rows use it; there is no solid sent bubble.
- Olive used as text is `primary` (same value as the fill).
- Toasts use one neutral style on `pane`. Status is shown by filled icon shape (check, info, warning, error) in text ink, never by green, blue, amber or red.
- Error text uses `destructive`; it is the only status colour.

## Auth screens

- Desktop: a 1:1 split. Form on the left on `pane`, in a 25rem column centred vertically under the brand header. Brand side on the right on `canvas`: a large soft tint circle holding an original inline SVG illustration of five different people with their devices (`components/auth/brand-scene.tsx`, colours from palette variables so it follows both themes), with message bubbles beside their owners, the headline and the description, no boxed panel. Mobile: one column under a slim brand header.
- Type: headings are 36px bold with tight tracking, descriptions 16px muted. Controls are 48px high; inputs and primary buttons are fully rounded (`rounded-pill`). Spacing: heading block to first field 32px, label to input 8px, input to hint 6px, field gap 20px, last field to button 24px.
- The "New here" / "Already have an account" link sits under the primary button. Google sign-in is last in the form after an "or" divider.
- Illustration shadows use the `shade` colour (olive-black in both themes). Skin, hair and a few clothing accents in the illustration are fixed natural colours in both themes; surfaces, bubbles and the other clothing use palette variables.

## Buttons and cursors

- Google button: white background and `#747775` border in both themes, `#1f1f1f` text, four-colour logo; hover, focus and pressed darken the white as in Google's guidelines.
- Outline buttons are filled with the soft tint (`secondary`) so they read on both `pane` and `canvas`; hover uses `tint-border`.
- A base-layer rule in `globals.css` gives links, buttons, `role=button/tab/menuitem/switch/checkbox/radio/option`, summary, select, checkbox and radio inputs and their labels `cursor: pointer`, and disabled controls `not-allowed`.

## Copy

- Short UI text has no trailing full stop. Several sentences in one value keep their inner full stops, but the last one has none. Question marks stay where they carry meaning.

## Links

- Links are never underlined, at rest, on hover or on focus. They use the shared `.link` class: text colour (`ink`), semibold weight, `ink-muted` on hover (4.5:1 on both surfaces), pointer cursor and the standard focus ring.
- Known gap: WCAG 1.4.1 asks for a 3:1 contrast between an inline link and its surrounding text when colour is the only cue. With the palette, `ink` against `ink-muted` is 2.7:1 in light and 1.6:1 in dark, so inline links rely on weight and position (they sit on their own line next to a short question) rather than meeting 3:1.

## Raw colour exceptions

Everything uses tokens except two deliberate cases: the Google button (follows Google's brand guidelines) and the auth illustration's skin, hair and accent clothing colours.

## Motion

- Tokens in `globals.css`: `--ease-soft` (cubic-bezier 0.22, 1, 0.36, 1), `--duration-fast` 150ms (hover, press, focus), `--duration-base` 300ms (validation reveal), `--duration-slow` 600ms (entrance). Utilities: `animate-enter-up`, `animate-enter-scale`, `animate-reveal`, `animate-pop`, `animate-ping-once`; `.stagger` staggers the children of a form by 60ms.
- The auth illustration is alive: each person drifts slowly (up to about 10px horizontally and 8px vertically, 11 to 20s loops) and their bubbles and reactions move with them. Seven curved, elastic dotted links join each person to two or three others; their endpoints stay on the circle edges while the control points drift, so the lines flex like a network. A small dot travels along a link when a message is sent. Bubbles pop in turn over a 10s cycle, typing dots pulse and the characters blink. The loop pauses when the tab is hidden or the illustration is off screen. Circles keep at least 24px apart at the closest point of the drift (63px at rest); `brand-motion.test.ts` samples the loop.
- Decorative ambient motion (the illustration drift, links, bubbles, typing dots, blinking) loops in the default mode and is static under `prefers-reduced-motion`: entrances, transitions and UI animation collapse to 0.01ms with no delay, every `.scene-*` loop is switched off, the script loop does not start, and the settled layout is shown. Bubbles are hidden only while a loop is waiting to start, never flashing at load or restart (`animation-fill-mode: backwards`).

## Accessibility

- Text pairs are at least 4.5:1, non-text boundaries (input border, focus ring, fill) at least 3:1, and interactive targets at least 44px in both themes.
- `src/lib/contrast.test.ts` checks these pairs for both themes.
- Motion is reduced under `prefers-reduced-motion`.

## Shape

- Panes are rounded cards (`rounded-pane`) on the `canvas`; controls use `rounded-control`; tiles use `rounded-tile`. Auth inputs and large buttons use `rounded-pill`.

## Fonts

- Geist Sans and Geist Mono load through `next/font`, which self-hosts them with size-adjusted fallbacks so text does not shift on load.

## Adding a token

Define it for `:root` and `.dark`, map it in `@theme inline`, and add its text/background pairs to the contrast test.
