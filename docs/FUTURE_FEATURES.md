# Future StreamGuard Features

This document is a proposed backlog for future StreamGuard versions. The suggested priority starts with features that have the biggest impact on usability and operational safety.

## Suggested Priority

1. Full Options Page
2. In-UI Rule Manager
3. Severity Preview
4. On-Page Message Highlight
5. Safe Mode
6. Settings Import/Export
7. Better Audit Log
8. Smart Spam Detection
9. Rule Categories
10. Site Adapter Layer

## 1. Full Options Page

A separate settings page for deeper extension management.

Suggested items:

- Rule configuration
- Timeout duration configuration
- Trusted user management
- History and log management
- Settings import/export
- Separate reset controls for different sections

The popup should remain for quick controls, while the Options Page should handle more serious configuration.

## 2. In-UI Rule Manager

Allow adding, removing, and editing rules without code changes.

Each rule can include these fields:

- `word`
- `severity`
- `enabled`
- `category`
- `notes`
- `createdAt`
- `updatedAt`

## 3. Settings Import/Export

JSON import and export for transfer or backup.

Exportable data:

- config
- toxic rules
- trusted users
- logs
- user history

## 4. Advanced Whitelist and Blacklist

The current trusted users feature can become a user policy system.

Suggested roles:

- `trusted`: no real action is performed on the user
- `watchlist`: higher sensitivity for the user
- `strict`: severity boost for the user
- `never-timeout`: log only, even in real mode

## 5. Severity Preview

A test input inside the popup or Options Page for checking detector behavior.

Suggested output:

- whether the message is toxic or clean
- matched rules
- reason for each match
- base severity
- final severity
- suggested timeout
- explanation of applied boosts

## 6. Better Audit Log

Turn logs into a searchable and filterable view.

Suggested filters:

- username
- toxic/spam
- dry-run/timeout
- severity
- time range
- matched word
- reason

## 7. Undo / Cooldown

Reduce the risk of wrong actions in real mode.

Ideas:

- cooldown between consecutive actions on one user
- show the last action and its time
- prevent repeated timeouts for the same user within a short window
- limited undo or cancel if the API/DOM allows it

## 8. Smart Spam Detection

Spam detection should not rely only on exact repeated messages.

Simple ideas:

- similarity between messages
- remove emoji and punctuation before fingerprinting
- detect messages that only change spacing or decorative characters
- limit burst messages from one user

## 9. Rule Categories

Categorize rules for better control.

Suggested categories:

- insult
- sexual
- harassment
- hate
- spam
- bypass

Each category should be separately enabled or disabled.

## 10. Site Adapter Layer

Separate Aparat-dependent logic to support other sites.

Suggested structure:

```text
content/adapters/
  aparat.js
  youtube.js
  twitch.js
```

Each adapter should be responsible for:

- finding message nodes
- extracting usernames
- extracting text
- opening the moderation menu
- applying timeout/block actions

## 11. On-Page Message Highlight

Highlight suspicious messages inside chat in Dry Run.

Suggested behavior:

- toxic messages get a mild red border or background
- spam gets a warning color
- small tooltip or badge with severity
- no chat layout changes

## 12. Stats Dashboard

A statistical view for moderators.

Suggested stats:

- detections per day
- real timeout count
- toxic-to-spam ratio
- high-risk users
- most frequent rules
- severity trend over time

## 13. Confidence and Explainability

Every decision should be explainable.

Each log should show:

- matched rule
- reason such as `exact_word` or `compact_match`
- base severity
- user history boost
- multi-match boost
- final timeout

## 14. Safe Mode

If Aparat selectors change or a real action fails, the extension should automatically behave conservatively.

Suggested behavior:

- automatically return to Dry Run after several action errors
- show a warning in the popup and panel
- record the error in health events
- prevent real actions until a moderator confirms

## 15. Backup Migration

Storage migration will be needed in future versions.

Suggested idea:

- add `schemaVersion` to storage
- migration step for each version
- backup before migration
- show migration results in health events

## Implementation Note

The best starting point is likely `Options Page` and `Rule Manager`, because they provide the foundation for many later features.
