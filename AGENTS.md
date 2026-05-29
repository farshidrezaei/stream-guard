# StreamGuard Agent Instructions

This file is for AI agents and developers who want to work on the project without breaking extension behavior.

## Core Principles

- The project has no build step. Files must be loaded directly by Chrome.
- The order of `content/*.js` files in `manifest.json` is an execution contract. Do not change it without checking dependencies.
- All content modules use the shared `window.StreamGuardContent` namespace.
- Do not add public console controls. The official UI is only the popup and the floating panel.
- The default `Dry Run` behavior must be preserved.
- Do not add external dependencies unless they are truly needed and documented first.
- Aparat selectors are fragile. Any change in `content/message-selectors.js`, `content/aparat-actions.js`, or `content/message-dom.js` must be manually tested on a real page.

## Safe Changes

- To add a new rule, change only `content/dictionary.js`.
- To change the detection algorithm, read `content/detector.js` and `content/spam.js` first.
- To change the popup UI, touch only `popup/*` unless new data is needed from content scripts.
- To change data received by the popup, review `content/status.js` and `content/runtime-bridge.js` together.
- To change the floating panel:
  - HTML: `content/panel-render.js`
  - CSS: `content/panel-styles.js`
  - Events and drag: `content/panel-controller.js`

## Before Finishing

These commands must pass:

```bash
for f in content/*.js popup/popup.js; do node --check "$f" || exit 1; done
node -e "const fs=require('fs'); const m=JSON.parse(fs.readFileSync('manifest.json','utf8')); for (const s of m.content_scripts[0].js) if (!fs.existsSync(s)) throw new Error('missing '+s); console.log('manifest paths ok')"
rg -n "index\\.js|AutoMod|console\\.|AUTO MODERATION|aparat-auto-mod" content popup manifest.json
```

If you changed the UI, reload the Chrome extension and refresh the Aparat page.
