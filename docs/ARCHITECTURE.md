# StreamGuard Architecture

StreamGuard is a Chrome Extension using Manifest V3. The current architecture is designed without a bundler so the project folder can be installed directly in Chrome with `Load unpacked`.

## Execution Flow

1. Chrome loads the files in `content_scripts[0].js` from `manifest.json`, in order, on Aparat pages.
2. `content/namespace.js` prepares the shared `window.StreamGuardContent` namespace.
3. The config, dictionary, storage, detector, and UI modules register functions and state on that namespace.
4. `content/main.js` runs last, starts the observer, creates the floating panel, and registers lifecycle cleanup.
5. The popup talks to `content/runtime-bridge.js` through `chrome.tabs.sendMessage`.

## Main Boundaries

- Content scripts: detection logic, storage, floating panel, and Aparat DOM interaction
- Popup: control dashboard and status display
- Manifest: permissions, load order, icons, and web accessible resources
- Assets: extension and UI icons

## State

Primary state is stored in `window.StreamGuardContent`:

- `config`: runtime settings such as `enabled`, `dryRun`, `detectToxic`, and `detectSpam`
- `storedState`: persisted data including settings, users, and logs
- `recentUserMessages`: short-term memory for spam detection
- `handledMessageSignatures`: short-term dedupe to avoid counting a re-rendered message as a new message
- `userOffenses`: session memory for repeated-offense escalation
- `systemEvents`: errors and events visible in the UI

## Storage

Two storage layers are used:

- `chrome.storage.local`: primary extension storage
- `localStorage`: fallback and compatibility with older versions

Current keys:

- `aparat_auto_moderation_state_v1` for localStorage
- `state` for chrome.storage.local

## Popup Message Path

The popup sends messages with the `streamguard` scope. The runtime bridge supports these types:

- `get-status`
- `set-config`
- `add-trusted`
- `remove-trusted`
- `clear-logs`
- `reset-session`
- `reset-storage`

Standard response:

```js
{
  ok: true,
  status: SG.getStatus()
}
```

Error response:

```js
{
  ok: false,
  error: "..."
}
```

## Moderation Path

1. The `MutationObserver` in `content/main.js` sees new nodes.
2. `content/message-selectors.js` selects the main username and text elements, while ignoring reply boxes.
3. `content/message-dom.js` extracts Aparat messages.
4. Trusted users are skipped.
5. Spam and toxic detection run.
6. `content/detector.js` builds the final decision.
7. `content/aparat-actions.js` only logs in Dry Run, and in real mode acts through the Aparat UI.

Before spam or toxic detection, a signature is built from `username + fingerprint(message)`. If the same signature was seen within the recent `duplicateRenderWindowMs`, the message is skipped so Aparat DOM re-renders do not cause spam false positives.

## High-Risk Areas

- Aparat DOM selectors:
  - `.message`
  - `.message__text`
  - `.message__username`
  - `.replay-box`
  - `.replay-text`
  - `.replay-user`
  - `button[aria-label="block"]`
  - `button.timeout-btn`
- Enabling `dryRun = false`
- Changing file order in `manifest.json`
- Changing the storage schema without a migration
