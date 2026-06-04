# ableton-web-components

High-fidelity, framework-agnostic **web components that look and behave like native Ableton Live controls** — built for the new [Ableton Extensions SDK](https://ableton.github.io/extensions-sdk/) webviews and for any Live-themed web UI.

Think of this as the web equivalent of Max's `live.dial`, `live.slider`, and friends: a kit of pixel-accurate, automatable, theme-aware controls so the community can build extensions that feel like they belong inside Live.

> **Status:** early scaffold. `<able-dial>` is the first proof component. APIs will change.

## Why this exists

On 2 June 2026 Ableton shipped the **Extensions SDK** (Live 12.4.5 beta). Extensions render their UI in a **webview** using standard HTML/CSS/JS — but Ableton ships **no UI components**. Every extension author currently hand-rolls their own knobs and sliders, so extensions look like generic web pages instead of native Live devices.

This project fills that gap with controls that:

- **Look like Live** — geometry and colors recreated from scratch (see [Fidelity & legal](#fidelity--legal)).
- **Match the user's theme** — CSS custom properties mirror Live's `.ask` theme variable names, so components can auto-adapt to the active skin.
- **Work in any framework** — they're standard Custom Elements (built with [Lit](https://lit.dev)). Drop them into React, Vue, Svelte, or plain HTML.

## Install

```bash
npm install ableton-web-components
```

```js
import 'ableton-web-components';        // registers all <able-*> elements
import 'ableton-web-components/theme.css'; // default Live-dark theme tokens
```

Or via CDN for zero-build extensions:

```html
<link rel="stylesheet" href="https://unpkg.com/ableton-web-components/dist/ableton-web-components.css" />
<script type="module" src="https://unpkg.com/ableton-web-components"></script>
```

## Usage

```html
<able-dial value="64" min="0" max="127" label="Freq"></able-dial>
<able-dial value="-6" min="-70" max="6" default="0" unit="dB" show-value></able-dial>
```

```js
const dial = document.querySelector('able-dial');
dial.addEventListener('input', (e) => console.log(e.detail.value)); // while dragging
dial.addEventListener('change', (e) => console.log(e.detail.value)); // on release
```

### `<able-dial>`

| Attribute     | Type    | Default | Notes                                            |
| ------------- | ------- | ------- | ------------------------------------------------ |
| `value`       | number  | `0`     | Current value                                    |
| `min` / `max` | number  | `0`/`127` | Range                                          |
| `step`        | number  | `0`     | `0` = continuous                                 |
| `default`     | number  | `0`     | Value restored on double-click                   |
| `decimals`    | number  | `2`     | Display rounding                                 |
| `label`       | string  | `''`    | Caption under the dial                           |
| `show-value`  | boolean | `false` | Show live value instead of `label`               |
| `unit`        | string  | `''`    | Appended to displayed values (e.g. `dB`, `%`)    |
| `disabled`    | boolean | `false` |                                                  |

Interaction follows Live conventions: **vertical drag** to change, **Shift+drag** for fine control, **double-click** to reset, full **keyboard** support (arrows / Page / Home / End), and `role="slider"` ARIA.

## Theming

All visuals are driven by CSS custom properties in [`src/theme.css`](src/theme.css), named to mirror Live's `.ask` keys (e.g. `--able-control-foreground`, `--able-control-filled`). Override them on `:root` or any container to retheme, or to pipe in the host's active Live theme at runtime from an Extension.

## Develop

```bash
npm install
npm run dev         # demo page at http://localhost:5173
npm run storybook   # component explorer
npm run build       # library -> dist/
npm run typecheck
```

## Fidelity & legal

This project **does not redistribute any Ableton or Cycling '74 assets.** All control geometry is original SVG/CSS, recreated by measuring screenshots and sampling colors from publicly editable `.ask` theme files. See [docs/FIDELITY.md](docs/FIDELITY.md) for the recreation process and [PRIOR-ART.md](PRIOR-ART.md) for related projects and how this differs.

Not affiliated with or endorsed by Ableton AG.

## License

[MIT](LICENSE)
