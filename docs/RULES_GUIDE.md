# Detection Rules Guide

Toxic rules are stored in `content/dictionary.js`.

## Rule Shape

```js
{ word: "word or phrase", severity: 2 }
```

## Severity

| Value | Meaning | Effect |
| --- | --- | --- |
| `1` | Light | Shorter timeout |
| `2` | Medium | Default for many rules |
| `3` | Severe | Longer timeout |
| `4` | Very severe | Highest base level |

Timeout duration comes from `content/config.js`:

```js
timeoutDurations: [1, 10, 30, 60]
```

That means severities 1 through 4 map to 1, 10, 30, and 60 minutes.

## Match Logic

The detector in `content/detector.js` has several match paths:

- `exact_word`: direct word in normalized text
- `short_word_separated`: short word with spacing between letters
- `compact_match`: removed spacing and punctuation for bypass detection
- `repeated_letters`: removed repeated letters for stretched-word detection

## Adding a New Rule

1. Add the rule to `SG.toxicRules`.
2. Choose the appropriate severity.
3. For multi-word phrases, write the natural phrase form.
4. Run syntax checks.
5. Test manually with `Dry Run`.

## Important Notes

- Very short rules create more false positives.
- Use high severity only for genuinely severe cases.
- For Finglish, add common bypass forms separately.
- If a new rule causes false positives, review its severity or make the rule more specific before removing it immediately.
