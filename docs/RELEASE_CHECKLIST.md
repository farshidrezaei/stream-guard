# Release Checklist

## Before Release

- The version in `manifest.json` has been increased.
- `CHANGELOG.md` has been updated.
- `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, and `CODE_OF_CONDUCT.md` are still accurate.
- All icons exist:
  - `assets/icons/icon16.png`
  - `assets/icons/icon32.png`
  - `assets/icons/icon48.png`
  - `assets/icons/icon128.png`
- The extension reloads in `chrome://extensions` without errors.
- The popup has been tested on Aparat and non-Aparat pages.
- The floating panel has been tested on Aparat.
- `Dry Run` is enabled by default.
- Real mode has confirmation.

## Technical Checks

```bash
for f in content/*.js popup/popup.js; do node --check "$f" || exit 1; done
node -e "const fs=require('fs'); const m=JSON.parse(fs.readFileSync('manifest.json','utf8')); for (const s of m.content_scripts[0].js) if (!fs.existsSync(s)) throw new Error('missing '+s); console.log('manifest paths ok')"
```

## Manual Checks

- A toxic message is logged in Dry Run.
- Repeated spam is detected.
- A trusted user is skipped.
- Clear logs works.
- Reset storage works.
- Selector errors are visible in the system health UI.

## After Release

- If Aparat selectors change, first inspect `content/message-selectors.js`, `content/message-dom.js`, and `content/aparat-actions.js`.
- If users report false positives, first inspect `content/dictionary.js` and rule severities.
