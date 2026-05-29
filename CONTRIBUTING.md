# Contributing

Thanks for considering a contribution to StreamGuard.

## Before You Start

- Read `AGENTS.md` and `docs/DEVELOPMENT.md`.
- Keep the extension loadable directly by Chrome. Do not add a build step unless it has been discussed first.
- Keep `Dry Run` as the default behavior.
- Do not add public console controls.
- Treat Aparat selectors as fragile and test selector changes manually on a real page.

## Development Workflow

1. Install the extension with `Load unpacked` from `chrome://extensions`.
2. Make a focused change.
3. Run the required validation commands:

```bash
for f in content/*.js popup/popup.js; do node --check "$f" || exit 1; done
node -e "const fs=require('fs'); const m=JSON.parse(fs.readFileSync('manifest.json','utf8')); for (const s of m.content_scripts[0].js) if (!fs.existsSync(s)) throw new Error('missing '+s); console.log('manifest paths ok')"
rg -n "index\\.js|AutoMod|console\\.|AUTO MODERATION|aparat-auto-mod" content popup manifest.json
```

4. If you changed UI or selectors, reload the extension and refresh the Aparat page.
5. Update documentation when behavior, files, or workflows change.

## Pull Request Checklist

- The change is scoped and avoids unrelated refactors.
- `Dry Run` remains the default.
- Manifest content script order is unchanged unless dependency order was reviewed.
- Required validation commands pass.
- Manual Chrome testing is documented when needed.
- New user-facing behavior is documented in `README.md` or `docs/`.

## Reporting Bugs

Use the bug report template when available. Include:

- Chrome or Chromium version
- Extension version
- Steps to reproduce
- Expected behavior
- Actual behavior
- Relevant screenshots or logs

Do not include private stream data, personal information, or moderator credentials.
