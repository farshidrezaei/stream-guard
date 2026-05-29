# AI Agent Guide

This document is for agents that will make code changes in StreamGuard.

## Project Summary

StreamGuard is a Chrome Extension with no build step. Files are loaded directly from `manifest.json`. Content scripts work through the shared `window.StreamGuardContent` namespace, and the popup communicates with the active tab through the message bridge.

## Before Changing Code

1. Read `manifest.json` to understand the load order.
2. Read `docs/MODULE_MAP.md` to choose the correct file.
3. For rule changes, touch only `content/dictionary.js` and, if needed, `content/detector.js`.
4. For UI changes, distinguish between the popup and the floating panel.

## Constraints

- `index.js` does not exist and must not be reintroduced.
- `window.AutoMod` or public console controls must not return.
- Do not use `console.log` for runtime behavior. Errors should be visible in the UI through `SG.reportSystemEvent`.
- Do not add build tooling unless explicitly requested.
- If you add a new content file, it must also be added to `manifest.json`.
- If a new asset path is used in the content page, it likely must be registered in `web_accessible_resources`.

## Dependency Order

Current content script order:

1. `namespace.js`
2. `dictionary.js`
3. `config.js`
4. `text-utils.js`
5. `formatters.js`
6. `events.js`
7. `storage.js`
8. `user-state.js`
9. `spam.js`
10. `detector.js`
11. `moderation-log.js`
12. `message-selectors.js`
13. `aparat-actions.js`
14. `message-dom.js`
15. `status.js`
16. `panel-render.js`
17. `panel-styles.js`
18. `panel-controller.js`
19. `runtime-bridge.js`
20. `main.js`

`main.js` must remain last.

## Common Tasks

### Add a Toxic Rule

- File: `content/dictionary.js`
- Add `{ word, severity }`
- Run syntax checks
- Test in Dry Run

### Change Popup UI

- Files: `popup/popup.html`, `popup/popup.css`, `popup/popup.js`
- If new data is needed, update `content/status.js`

### Change Floating Panel

- Render: `content/panel-render.js`
- Styles: `content/panel-styles.js`
- Behavior: `content/panel-controller.js`

### Change Message Protocol

- Popup sender: `popup/popup.js`
- Receiver: `content/runtime-bridge.js`
- Status shape: `content/status.js`

## Required Validation

Run:

```bash
for f in content/*.js popup/popup.js; do node --check "$f" || exit 1; done
node -e "const fs=require('fs'); const m=JSON.parse(fs.readFileSync('manifest.json','utf8')); for (const s of m.content_scripts[0].js) if (!fs.existsSync(s)) throw new Error('missing '+s); console.log('manifest paths ok')"
rg -n "index\\.js|AutoMod|console\\.|AUTO MODERATION|aparat-auto-mod" content popup manifest.json
```

If you changed manifest paths or assets, also verify those files exist.

## Human-Facing Final Note

When reporting changes, mention:

- which files changed
- whether syntax checks passed
- whether manual Chrome testing is still needed
