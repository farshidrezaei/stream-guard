# Manual Testing Checklist

This project currently has no automated tests. Use this checklist for manual testing before handoff or release.

## Install Test

- The extension installs with `Load unpacked`.
- The StreamGuard icon appears in `chrome://extensions`.
- The toolbar icon is displayed correctly.
- After reloading the extension, there are no manifest errors.

## Popup Test

- The popup opens on an Aparat page.
- The popup shows an offline message on non-Aparat pages.
- The `enabled/stopped` status changes correctly.
- Toxic and spam toggles work.
- Enabling real timeout mode requires confirmation.
- The `Detections`, `Trusted`, and `Health` tabs switch correctly.
- Adding a trusted user in the popup is saved.
- Removing a trusted user from the popup works.
- Clearing logs updates the UI.
- Reset session clears temporary memory.
- Reset storage clears logs and history after confirmation.

## Floating Panel Test

- The panel appears on an Aparat page.
- The icon appears inside the panel.
- The panel collapses and expands.
- Dragging the panel works, and position persists after refresh.
- Panel toggles stay synchronized with the popup.
- Trusted users can be added and removed from the panel.
- System health events appear inside the panel.

## Dry Run Test

- Initial mode is `Dry Run`.
- A toxic message creates a log entry.
- In Dry Run, no real action is performed on the Aparat UI.
- Matched words and suggested timeout appear in the log.

## Toxic Detection Test

Test samples in a safe environment without harassing real users.

- Direct words are detected.
- Words with extra spacing or symbols are detected.
- Repeated letters are detected.
- Finglish words are detected.
- A trusted user is skipped even with a toxic message.

## Spam Detection Test

- Send the same message from one user multiple times within less than one minute.
- After crossing `repeatedMessageLimit`, a spam log is created.
- After the time window passes, spam memory is cleaned.
- If the same message re-enters the DOM because of a page re-render, the repeat count must not increase.

## Real Mode Test

Only test with an account and environment where you are authorized to do so.

- Enabling real mode requires confirmation.
- For a toxic message, the user modal opens.
- The block button is found.
- The timeout option matching severity is selected.
- User history is saved in storage.
- If selectors are not found, an error is recorded in the system health UI.

## Regression Test After Refactor

- `manifest.json` still loads all content files in the correct order.
- The popup still sends messages with the `streamguard` scope.
- `content/runtime-bridge.js` still accepts that scope.
- No references to `index.js` or `AutoMod` remain.
