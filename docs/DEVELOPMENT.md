# Development Guide

## Requirements

- Chrome or Chromium
- Node.js only for syntax checks
- `rg` for fast search, with other tools as a fallback if it is unavailable

## Development Install

1. Go to `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select the project folder.
5. After every content script or manifest change, reload the extension.
6. Refresh the Aparat page.

## Coding Conventions

- Files run directly in Chrome without a build step.
- Do not use `import/export` unless we decide to add a build step.
- Every content module should be inside an IIFE:

```js
(() => {
    const SG = window.StreamGuardContent;
})();
```

- Shared state and functions should be registered on `SG`.
- Do not use public console APIs such as `window.AutoMod`.
- Always account for `dryRun` before real actions.

## Changing Rules

Rules are in `content/dictionary.js`:

```js
{ word: "example", severity: 2 }
```

Severity levels:

- `1`: light
- `2`: medium
- `3`: severe
- `4`: very severe

## Changing UI

Popup:

- HTML: `popup/popup.html`
- CSS: `popup/popup.css`
- JS: `popup/popup.js`

Floating panel:

- HTML render: `content/panel-render.js`
- CSS: `content/panel-styles.js`
- Events: `content/panel-controller.js`

## Changing the Status API

If the popup needs new data:

1. Add the field in `content/status.js`.
2. If a new message is needed, change `content/runtime-bridge.js`.
3. Add rendering in `popup/popup.js`.
4. Add related UI in `popup/popup.html` and `popup/popup.css`.

## Validation Commands

```bash
for f in content/*.js popup/popup.js; do node --check "$f" || exit 1; done
node -e "const fs=require('fs'); const m=JSON.parse(fs.readFileSync('manifest.json','utf8')); for (const s of m.content_scripts[0].js) if (!fs.existsSync(s)) throw new Error('missing '+s); console.log('manifest paths ok')"
rg -n "index\\.js|AutoMod|console\\.|AUTO MODERATION|aparat-auto-mod" content popup manifest.json
```

## Adding a New Content File

1. Create the file in `content/`.
2. Identify its dependencies.
3. Add the file path at the correct position in `manifest.json`.
4. Run syntax checks.
5. Register it in `docs/MODULE_MAP.md`.
