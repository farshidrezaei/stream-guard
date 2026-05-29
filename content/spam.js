(() => {
    const SG = window.StreamGuardContent;

    SG.normalizeMessageFingerprint = text => SG.removeRepeatedLetters(SG.compact(text));

    SG.getMessageSignature = (username, text) =>
        `${SG.normalize(username)}::${SG.normalizeMessageFingerprint(text)}`;

    SG.wasRecentlyHandledMessage = (username, text) => {
        const signature = SG.getMessageSignature(username, text);
        const now = Date.now();
        const lastSeenAt = SG.handledMessageSignatures.get(signature) || 0;

        SG.handledMessageSignatures.set(signature, now);

        return now - lastSeenAt <= SG.config.duplicateRenderWindowMs;
    };

    SG.pruneRecentMessages = (entries, now) =>
        entries.filter(entry => now - entry.timestamp <= SG.config.spamWindowMs);

    SG.recordRecentUserMessage = (username, text) => {
        const normalizedUsername = SG.normalize(username);
        const now = Date.now();
        const fingerprint = SG.normalizeMessageFingerprint(text);
        const currentEntries = SG.recentUserMessages.get(normalizedUsername) || [];
        const entries = SG.pruneRecentMessages(currentEntries, now);

        entries.push({
            text,
            fingerprint,
            timestamp: now,
        });

        SG.recentUserMessages.set(normalizedUsername, entries);

        const repeatCount = entries.filter(entry =>
            entry.fingerprint && entry.fingerprint === fingerprint
        ).length;

        return {
            fingerprint,
            repeatCount,
            isSpam: repeatCount > SG.config.repeatedMessageLimit,
        };
    };

    SG.cleanupRecentUserMessages = () => {
        const now = Date.now();

        SG.recentUserMessages.forEach((entries, username) => {
            const activeEntries = SG.pruneRecentMessages(entries, now);

            if (activeEntries.length) {
                SG.recentUserMessages.set(username, activeEntries);
            } else {
                SG.recentUserMessages.delete(username);
            }
        });

        SG.handledMessageSignatures.forEach((timestamp, signature) => {
            if (now - timestamp > SG.config.spamWindowMs) {
                SG.handledMessageSignatures.delete(signature);
            }
        });
    };
})();
