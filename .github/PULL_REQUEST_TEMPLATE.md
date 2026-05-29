## Summary

- 

## Validation

- [ ] `for f in content/*.js popup/popup.js; do node --check "$f" || exit 1; done`
- [ ] `node -e "const fs=require('fs'); const m=JSON.parse(fs.readFileSync('manifest.json','utf8')); for (const s of m.content_scripts[0].js) if (!fs.existsSync(s)) throw new Error('missing '+s); console.log('manifest paths ok')"`
- [ ] `rg -n "index\\.js|AutoMod|console\\.|AUTO MODERATION|aparat-auto-mod" content popup manifest.json`
- [ ] Manual Chrome testing, if UI/selectors changed

## Checklist

- [ ] `Dry Run` remains the default
- [ ] Manifest content script order was preserved or dependency changes are explained
- [ ] Public console controls were not added
- [ ] Documentation was updated when needed
- [ ] No private stream data, credentials, tokens, or personal data are included
