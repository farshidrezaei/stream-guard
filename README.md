<p align="center">
  <img src="assets/icons/icon128.png" alt="StreamGuard logo" width="96" height="96">
</p>

# StreamGuard

[Persian](README.fa.md)

A Chrome extension for automatic Aparat chat moderation with a popup dashboard, an in-page floating panel, toxic language detection, repeated spam detection, trusted users, and visible moderation logs.

## Screenshots

| Popup dashboard | Floating panel |
| --- | --- |
| ![StreamGuard popup dashboard](docs/popup.png) | ![StreamGuard floating panel](docs/floating.png) |

## Open Source

StreamGuard is open source under the [MIT License](LICENSE).

Before contributing, read [Contributing](CONTRIBUTING.md), [Code of Conduct](CODE_OF_CONDUCT.md), and [Security Policy](SECURITY.md). For general help, see [Support](SUPPORT.md). Release notes are tracked in [Changelog](CHANGELOG.md).

## Project Status

- Project type: Chrome Extension with Manifest V3
- Target platform: `aparat.com` and `www.aparat.com`
- Build step: none
- External dependencies: none
- User control surface: popup and in-page floating panel
- Public console control surface: none

## Install in Chrome

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select this project folder.
5. Open or refresh an Aparat page.

## Usage

- The default mode is `Dry Run`; detections are only logged in the UI.
- Use the extension popup or the in-page floating panel to control the system, toxic detection, spam detection, and real timeout mode.
- Trusted users are skipped for real actions.
- Public console controls have been removed; management happens through the extension UI.

## Documentation

- [AI Agent Guide](docs/AI_AGENT_GUIDE.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Module Map](docs/MODULE_MAP.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Manual Testing Checklist](docs/TESTING.md)
- [Detection Rules Guide](docs/RULES_GUIDE.md)
- [Release Checklist](docs/RELEASE_CHECKLIST.md)
- [Future Features](docs/FUTURE_FEATURES.md)
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## Main Files

- `manifest.json`: Manifest V3 extension definition
- `content/`: content script modules for dictionary, config, text utilities, detector, spam detection, storage, Aparat actions, floating panel, runtime bridge, and bootstrap
- `popup/popup.html`: popup UI
- `popup/popup.css`: popup styles
- `popup/popup.js`: popup-to-content-script communication

## License

MIT. See [LICENSE](LICENSE).
