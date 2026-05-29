(() => {
    const SG = window.StreamGuardContent;

    SG.getMessageNodes = node => {
        if (node.classList?.contains("message")) {
            return [node];
        }

        return [...node.querySelectorAll?.(".message") || []];
    };

    SG.handleMessageNode = messageNode => {
        if (SG.handledMessages.has(messageNode)) return;

        SG.handledMessages.add(messageNode);

        if (!SG.config.enabled) return;

        const textEl = SG.getMessageTextElement(messageNode);
        const usernameEl = SG.getMessageUsernameElement(messageNode);

        if (!textEl || !usernameEl) return;

        const text = SG.getElementText(textEl);
        const username = SG.getElementText(usernameEl);

        if (!text || !username) return;

        if (SG.wasRecentlyHandledMessage(username, text)) return;

        if (SG.isTrustedUser(username)) {
            SG.reportSystemEvent("trusted_skip", `${username} در لیست مطمئن است.`);
            return;
        }

        const spamInfo = SG.config.detectSpam
            ? SG.recordRecentUserMessage(username, text)
            : {
                repeatCount: 0,
                isSpam: false,
            };
        const matches = SG.config.detectToxic
            ? SG.findToxicMatches(text)
            : [];

        if (matches.length || spamInfo.isSpam) {
            const decision = SG.buildModerationDecision(username, text, matches, spamInfo);
            SG.queueAutoBan(messageNode, username, text, decision);
        }
    };
})();
