# Module Map

## Content Scripts

Load order in `manifest.json` matters.

| File | Responsibility |
| --- | --- |
| `content/namespace.js` | Creates the shared namespace, lifecycle key, and session state |
| `content/dictionary.js` | Toxic rules as `{ word, severity }` |
| `content/config.js` | Default config and storage keys |
| `content/text-utils.js` | Normalization, compacting, escaping, Persian digits, and match helpers |
| `content/formatters.js` | UI labels and formatters |
| `content/events.js` | System event recording for UI display |
| `content/storage.js` | chrome.storage/localStorage, config load/save |
| `content/user-state.js` | Trusted users, offenses, and timeout history |
| `content/spam.js` | Message fingerprinting, re-render dedupe, and spam detection |
| `content/detector.js` | Toxic detection, severity, and moderation decisions |
| `content/moderation-log.js` | Moderation log storage |
| `content/message-selectors.js` | Main text/username selection and reply box exclusion |
| `content/aparat-actions.js` | Real or dry-run action on a message |
| `content/message-dom.js` | Message node extraction and routing to the detector |
| `content/status.js` | Status snapshot creation for the popup |
| `content/panel-render.js` | Floating panel HTML |
| `content/panel-styles.js` | Floating panel CSS |
| `content/panel-controller.js` | Panel events, drag, reset, and trusted actions |
| `content/runtime-bridge.js` | Message bridge between popup and content |
| `content/main.js` | Observer, timers, cleanup, and bootstrap |

## Popup

| File | Responsibility |
| --- | --- |
| `popup/popup.html` | Popup dashboard structure |
| `popup/popup.css` | Popup design and responsive behavior |
| `popup/popup.js` | Active tab communication, status rendering, and event handling |

## Assets

| File | Usage |
| --- | --- |
| `assets/icons/icon16.png` | Small toolbar/icon use |
| `assets/icons/icon32.png` | Chrome UI |
| `assets/icons/icon48.png` | Popup and floating panel |
| `assets/icons/icon128.png` | Install and extensions page |
