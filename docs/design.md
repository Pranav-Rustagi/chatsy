# Design contract

All colour, radius and font values come from tokens in `apps/web/src/app/globals.css`. Components use the Tailwind token classes (`bg-pane`, `text-muted-foreground`, `rounded-pane`, ...), never raw colours.

## Palettes

- Light: tinted `canvas`, white `pane` cards, bright orange `primary` fills.
- Dark: near-black `canvas`, `pane` cards one step lighter, deeper orange `primary` fills (`#b4440a`) so white text stays readable.
- Orange used as text uses `link` (darker in light, lighter amber in dark), never `primary`.

## Accessibility

- Text pairs are at least 4.5:1 and control boundaries (`input`) at least 3:1 in both themes.
- `src/lib/contrast.test.ts` checks these pairs. The one exception is the light-mode `primary` fill against its foreground, where buttons and badges are identified by their dark-ink text rather than the fill edge.
- Motion is reduced under `prefers-reduced-motion`.

## Shape

- Panes are rounded cards (`rounded-pane`) on the `canvas`; controls use `rounded-control`; tiles use `rounded-tile`.

## Fonts

- Geist Sans and Geist Mono load through `next/font`, which self-hosts them with size-adjusted fallbacks so text does not shift on load.

## Adding a token

Define it for `:root` and `.dark`, map it in `@theme inline`, and add its text/background pairs to the contrast test.
